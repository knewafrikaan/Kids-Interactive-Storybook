/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let audioCtx: AudioContext | null = null;
let jingleIntervalId: any = null;
let jingleStep = 0;
let jingleGainNode: GainNode | null = null;
let isJinglePlaying = false;
let isNarrationMuted = false;

// Soft, soothing, and comforting African pentatonic Kalimba loop
const PENTATONIC_MELODY = [
  329.63, // E4
  392.00, // G4
  440.00, // A4
  523.25, // C5
  587.33, // D5
  523.25, // C5
  440.00, // A4
  392.00, // G4
  329.63, // E4
  293.66, // D4
  329.63, // E4
  392.00, // G4
  440.00, // A4
  523.25, // C5
  392.00, // G4
  329.63  // E4
];

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function startBackgroundJingle() {
  if (isJinglePlaying) return;
  try {
    const ctx = getAudioContext();
    if (!jingleGainNode) {
      jingleGainNode = ctx.createGain();
      jingleGainNode.connect(ctx.destination);
    }
    
    // Very quiet background volume so it doesn't distract the child
    jingleGainNode.gain.setValueAtTime(isNarrationMuted ? 0 : 0.015, ctx.currentTime);
    isJinglePlaying = true;
    jingleStep = 0;

    const playStep = () => {
      if (!isJinglePlaying) return;
      try {
        const now = ctx.currentTime;
        const freq = PENTATONIC_MELODY[jingleStep % PENTATONIC_MELODY.length];
        
        // Every 4th beat, play a light root harmony note an octave lower
        const playHarmony = jingleStep % 4 === 0;
        const harmonyFreq = PENTATONIC_MELODY[(jingleStep / 4) % PENTATONIC_MELODY.length] / 2;

        // Create a warm Kalimba-like plucking sound (triangle wave with fast decay)
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        
        // Fast plucking attack and decay
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.06, now + 0.01);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        
        osc.connect(oscGain);
        if (jingleGainNode) {
          oscGain.connect(jingleGainNode);
        }
        
        osc.start(now);
        osc.stop(now + 0.4);

        if (playHarmony) {
          const hOsc = ctx.createOscillator();
          const hGain = ctx.createGain();
          
          hOsc.type = 'sine';
          hOsc.frequency.setValueAtTime(harmonyFreq, now);
          
          hGain.gain.setValueAtTime(0, now);
          hGain.gain.linearRampToValueAtTime(0.04, now + 0.02);
          hGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
          
          hOsc.connect(hGain);
          if (jingleGainNode) {
            hGain.connect(jingleGainNode);
          }
          hOsc.start(now);
          hOsc.stop(now + 0.6);
        }
        
        jingleStep++;
      } catch (err) {
        console.warn("Error playing jingle step:", err);
      }
    };

    // Run the background jingle loop at a steady, calming heartbeat pace (480ms per note)
    jingleIntervalId = setInterval(playStep, 480);
  } catch (e) {
    console.warn("Could not start background jingle:", e);
  }
}

export function stopBackgroundJingle() {
  isJinglePlaying = false;
  if (jingleIntervalId) {
    clearInterval(jingleIntervalId);
    jingleIntervalId = null;
  }
}

export function setNarrationActive(active: boolean) {
  isNarrationMuted = active;
  if (jingleGainNode) {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      // Smooth 0.2s fade-out or fade-in transition
      jingleGainNode.gain.cancelScheduledValues(now);
      jingleGainNode.gain.setValueAtTime(jingleGainNode.gain.value, now);
      jingleGainNode.gain.linearRampToValueAtTime(active ? 0 : 0.015, now + 0.2);
    } catch (e) {
      console.warn("Could not adjust jingle gain:", e);
    }
  }
}

export function playSparkleSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Play a series of 5 rising, crystalline notes
    const notes = [880, 1046.5, 1318.5, 1568, 2093]; // A5, C6, E6, G6, C7
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gain.gain.setValueAtTime(0, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.3);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.3);
    });
  } catch (e) {
    console.error('Sparkle sound error', e);
  }
}

export function playBounceSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    // Sliding frequency from low to high and back to low to sound bouncy
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(350, now + 0.15);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.3);
    
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {
    console.error('Bounce sound error', e);
  }
}

export function playBeepSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Play two quick, techy square wave notes (robot sound)
    const notes = [600, 900];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      
      gain.gain.setValueAtTime(0.1, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.06);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.07);
    });
  } catch (e) {
    console.error('Beep sound error', e);
  }
}

export function playGiggleSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // A rapid wobbling vibration to simulate laughter
    const duration = 0.4;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    
    // Wobble the pitch
    for (let i = 0; i < 10; i++) {
      const time = now + (i / 10) * duration;
      const freq = 300 + (i % 2 === 0 ? 80 : -40);
      osc.frequency.setValueAtTime(freq, time);
    }
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + duration);
  } catch (e) {
    console.error('Giggle sound error', e);
  }
}

export function playFanfareSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Warm major chord celebration (C major)
    const chord = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.05);
      
      gain.gain.setValueAtTime(0, now + idx * 0.05);
      gain.gain.linearRampToValueAtTime(0.1, now + idx * 0.05 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 0.6);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.05);
      osc.stop(now + idx * 0.05 + 0.6);
    });
  } catch (e) {
    console.error('Fanfare sound error', e);
  }
}

export function playSound(type: 'sparkle' | 'bounce' | 'beep' | 'giggle' | 'fanfare') {
  switch (type) {
    case 'sparkle':
      playSparkleSound();
      break;
    case 'bounce':
      playBounceSound();
      break;
    case 'beep':
      playBeepSound();
      break;
    case 'giggle':
      playGiggleSound();
      break;
    case 'fanfare':
      playFanfareSound();
      break;
  }
}
