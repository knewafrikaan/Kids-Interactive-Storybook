/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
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
