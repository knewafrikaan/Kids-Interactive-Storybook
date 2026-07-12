/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, ArrowLeft, ArrowRight, BookOpen, Star, Sparkles, Smile, RefreshCw } from 'lucide-react';
import { Story, StoryPage, VocabularyWord } from '../types';
import { playSound, playFanfareSound, playBounceSound, playSparkleSound, setNarrationActive } from '../lib/audioEffects';

interface BookViewerProps {
  story: Story;
  onBackToLibrary: () => void;
  onUnlockAchievement: (id: string) => void;
  autoReadEnabled?: boolean;
}

export default function BookViewer({ story, onBackToLibrary, onUnlockAchievement, autoReadEnabled }: BookViewerProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedWord, setSelectedWord] = useState<VocabularyWord | null>(null);
  const [selectedChoiceIndex, setSelectedChoiceIndex] = useState<number | null>(null);
  const [choiceFeedback, setChoiceFeedback] = useState<string | null>(null);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const currentPage = story.pages[currentPageIndex];

  // Tokenize page text into words for highlighting
  const words = currentPage.text.split(' ');

  // Reset page states when switching pages and trigger auto-read
  useEffect(() => {
    stopReading();
    setSelectedWord(null);
    setSelectedChoiceIndex(null);
    setChoiceFeedback(null);
    onUnlockAchievement('first_page');

    if (autoReadEnabled) {
      const timer = setTimeout(() => {
        startReading();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [currentPageIndex, story.id, autoReadEnabled]);

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      try {
        if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
      } catch (err) {
        console.warn("Could not cancel speech on unmount:", err);
      }
    };
  }, []);

  const handleWordClick = (wordObj: VocabularyWord) => {
    setSelectedWord(wordObj);
    playSound(wordObj.soundType);
    onUnlockAchievement('play_sound');
  };

  const handleChoiceClick = (choiceText: string, index: number) => {
    setSelectedChoiceIndex(index);
    playBounceSound();
    
    const feedback = currentPage.choiceFeedback?.[choiceText] || "Wow! What an awesome choice! Let's read what happens next!";
    setChoiceFeedback(feedback);
    
    onUnlockAchievement('answer_quiz');
  };

  const startReading = () => {
    if (!window.speechSynthesis) {
      alert("Text-to-speech is not supported in this browser, but you can read with a companion!");
      return;
    }

    try {
      window.speechSynthesis.cancel(); // Stop any current speech
    } catch (err) {
      console.warn("Speech Synthesis cancel failed:", err);
    }
    
    // Clean up highlighted word
    setActiveWordIndex(null);

    const utterance = new SpeechSynthesisUtterance(currentPage.text);
    utteranceRef.current = utterance;

    // Search for a friendly, child-like English voice if available
    const voices = window.speechSynthesis.getVoices();
    const friendlyVoice = voices.find(
      v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Kore'))
    );
    if (friendlyVoice) {
      utterance.voice = friendlyVoice;
    }

    utterance.rate = 0.85; // Read slightly slower for early learners
    utterance.pitch = 1.1; // Sightly higher pitch for a friendly, bubbly sound

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
      setNarrationActive(true);
    };

    utterance.onpause = () => {
      setIsSpeaking(false);
      setIsPaused(true);
      setNarrationActive(false);
    };

    utterance.onresume = () => {
      setIsSpeaking(true);
      setIsPaused(false);
      setNarrationActive(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
      setActiveWordIndex(null);
      setNarrationActive(false);
    };

    // Magical word-by-word boundary tracking
    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        const charIndex = event.charIndex;
        // Map charIndex to word index
        const spokenTextSoFar = currentPage.text.substring(0, charIndex);
        const spokenWords = spokenTextSoFar.trim().split(/\s+/);
        // Word index corresponds to the length of words array spoken so far
        const index = spokenTextSoFar.trim() === '' ? 0 : spokenWords.length;
        if (index < words.length) {
          setActiveWordIndex(index);
        }
      }
    };

    utterance.onerror = (e) => {
      // Standard SpeechSynthesis cancels or page navigations trigger 'interrupted' or 'canceled'
      if (e.error === 'interrupted' || e.error === 'canceled') {
        return;
      }
      console.warn("Speech Synthesis status:", e.error || "unknown error");
      setIsSpeaking(false);
      setIsPaused(false);
      setNarrationActive(false);
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn("Speech Synthesis speak failed, likely blocked by browser/iframe policy:", err);
      setIsSpeaking(false);
      setIsPaused(false);
      setNarrationActive(false);
    }
  };

  const pauseReading = () => {
    try {
      if (window.speechSynthesis) {
        if (isSpeaking) {
          window.speechSynthesis.pause();
          setIsSpeaking(false);
          setIsPaused(true);
          setNarrationActive(false);
        } else if (isPaused) {
          window.speechSynthesis.resume();
          setIsSpeaking(true);
          setIsPaused(false);
          setNarrationActive(true);
        }
      }
    } catch (err) {
      console.warn("Speech Synthesis pause/resume failed:", err);
    }
  };

  const stopReading = () => {
    try {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch (err) {
      console.warn("Speech Synthesis cancel in stopReading failed:", err);
    }
    setIsSpeaking(false);
    setIsPaused(false);
    setActiveWordIndex(null);
    setNarrationActive(false);
  };

  const handleNextPage = () => {
    if (currentPageIndex < story.pages.length - 1) {
      setCurrentPageIndex(currentPageIndex + 1);
      playBounceSound();
    } else {
      // Completed the story!
      playFanfareSound();
      onUnlockAchievement('first_story');
      alert(`🎉 Wonderful job reading "${story.title}"! You completed the book and earned a sticker! Check your Sticker Book! 🏆`);
    }
  };

  const handlePrevPage = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
      playBounceSound();
    }
  };

  // Helper to check if a word matches our highlight list
  const getHighlightWordObject = (wordText: string): VocabularyWord | null => {
    // Strip punctuation
    const cleanWord = wordText.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g,"");
    return currentPage.highlightWords.find(hw => hw.word.toLowerCase() === cleanWord) || null;
  };

  return (
    <div id="book-viewer-panel" className="bg-amber-50/40 p-4 md:p-8 rounded-3xl border-4 border-amber-200 relative overflow-hidden">
      {/* Decorative stars in corners */}
      <div className="absolute top-4 left-4 text-amber-300 animate-pulse text-2xl">✨</div>
      <div className="absolute bottom-4 right-4 text-amber-300 animate-pulse text-2xl">✨</div>

      {/* Top Header Row */}
      <div className="flex items-center justify-between gap-4 mb-6 relative z-10">
        <button
          id="btn-back-to-library"
          onClick={onBackToLibrary}
          className="flex items-center gap-2 bg-white hover:bg-amber-100 text-amber-900 border-2 border-amber-200 font-bold px-4 py-2 rounded-full transition active:scale-95 shadow-sm text-sm"
        >
          <ArrowLeft className="w-4 h-4 text-amber-600" /> Book Library
        </button>

        <div className="text-center">
          <span className="text-xs font-black tracking-wider text-amber-700/60 uppercase">Now Reading</span>
          <h2 className="text-xl md:text-2xl font-black text-amber-950 flex items-center gap-2 justify-center">
            <span>{story.coverEmoji}</span> {story.title}
          </h2>
        </div>

        {/* Dynamic speech sound controls */}
        <div className="flex gap-2">
          {isSpeaking || isPaused ? (
            <>
              <button
                id="btn-tts-pause"
                onClick={pauseReading}
                className="bg-yellow-100 hover:bg-yellow-200 text-yellow-800 border-2 border-yellow-300 font-extrabold p-2.5 rounded-full transition active:scale-95 shadow-sm"
                title={isPaused ? "Resume Reading" : "Pause Reading"}
              >
                <Smile className="w-5 h-5 animate-spin" />
              </button>
              <button
                id="btn-tts-stop"
                onClick={stopReading}
                className="bg-rose-100 hover:bg-rose-200 text-rose-800 border-2 border-rose-300 font-extrabold p-2.5 rounded-full transition active:scale-95 shadow-sm"
                title="Stop Reading"
              >
                <VolumeX className="w-5 h-5" />
              </button>
            </>
          ) : (
            <button
              id="btn-tts-play"
              onClick={startReading}
              className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-400 to-green-400 hover:from-emerald-500 hover:to-green-500 text-white font-extrabold px-4 py-2.5 rounded-full shadow-md hover:shadow-lg transition active:scale-95"
            >
              <Volume2 className="w-5 h-5" /> Read To Me
            </button>
          )}
        </div>
      </div>

      {/* Main Physical Book Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-3xl border-4 border-amber-100 shadow-xl p-4 md:p-8 relative min-h-[420px]">
        
        {/* Left Side: Illustrated Canvas */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-amber-50/30 rounded-2xl border-2 border-amber-100 shadow-inner p-6 relative min-h-[250px] overflow-hidden">
          {/* Ambient illustration bubble */}
          <div className="absolute inset-0 bg-radial-gradient from-amber-100/50 via-transparent to-transparent pointer-events-none" />
          
          <div className="text-8xl md:text-9xl my-4 select-none drop-shadow-xl transform hover:scale-110 hover:rotate-3 transition duration-300 animate-fade-in relative z-10">
            {currentPage.illustrationEmoji}
          </div>
          
          <div className="bg-amber-100/80 border border-amber-200 text-amber-900 font-black px-4 py-1.5 rounded-full text-xs shadow-sm uppercase tracking-wider relative z-10 mt-4">
            📍 {story.setting}
          </div>
        </div>

        {/* Right Side: Reading Board */}
        <div className="lg:col-span-7 flex flex-col justify-between p-2 relative">
          
          {/* Vocabulary Popover Overlay (displays description if clicked) */}
          {selectedWord && (
            <div id="vocab-word-popover" className="mb-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl relative shadow-md animate-fade-in">
              <button
                id="close-vocab-popover"
                onClick={() => setSelectedWord(null)}
                className="absolute top-2 right-3 text-amber-900 font-bold text-xs hover:text-amber-600 bg-white border border-amber-100 px-2 py-0.5 rounded-full"
              >
                ✕ Close
              </button>
              <h4 className="font-extrabold text-amber-950 flex items-center gap-2">
                <span className="text-2xl">{selectedWord.emoji}</span>
                <span className="uppercase text-base underline decoration-amber-400 decoration-2">{selectedWord.word}</span>
              </h4>
              <p className="text-amber-900/90 text-sm mt-1.5 font-medium italic">
                "{selectedWord.definition}"
              </p>
              <button
                id="replay-vocab-sound"
                onClick={() => playSound(selectedWord.soundType)}
                className="mt-2 text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1 bg-white px-3 py-1 rounded-full shadow-sm border border-amber-100"
              >
                🔊 Play Magic Sound!
              </button>
            </div>
          )}

          {/* Interactive highlightable text panel */}
          <div className="space-y-4">
            <div className="text-xl md:text-2xl font-bold leading-relaxed text-slate-800 tracking-wide p-4 rounded-xl bg-amber-50/10 border-2 border-transparent">
              {words.map((word, index) => {
                const isHighlight = getHighlightWordObject(word);
                const isCurrentlySpoken = activeWordIndex === index;

                if (isHighlight) {
                  return (
                    <span key={index} className="inline-block mr-1.5 my-1">
                      <button
                        id={`highlight-btn-${isHighlight.word.toLowerCase()}`}
                        onClick={() => handleWordClick(isHighlight)}
                        className={`font-black rounded-lg px-2.5 py-1 text-amber-950 border-2 transition transform hover:scale-105 active:scale-95 ${
                          isCurrentlySpoken
                            ? 'bg-yellow-300 border-yellow-500 scale-105 ring-4 ring-yellow-200'
                            : 'bg-amber-100 hover:bg-amber-200 border-amber-300 shadow-sm animate-pulse cursor-pointer'
                        }`}
                      >
                        {word} {isHighlight.emoji}
                      </button>
                    </span>
                  );
                }

                return (
                  <span
                    key={index}
                    className={`inline-block mr-1.5 my-1 rounded-md px-1 transition-all duration-75 ${
                      isCurrentlySpoken
                        ? 'bg-yellow-200 text-slate-950 scale-105 font-extrabold ring-2 ring-yellow-100'
                        : ''
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </div>

            <p className="text-[11px] font-semibold text-slate-400 italic px-4">
              ✨ Tip: Click the <span className="bg-amber-100 text-amber-900 px-1 py-0.5 rounded font-bold border border-amber-200">sparkling bubble words</span> to hear their magical sounds and learn meanings!
            </p>
          </div>

          {/* Choice Prompt area */}
          {currentPage.choicePrompt && (
            <div className="mt-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 shadow-sm">
              <h3 className="font-extrabold text-slate-900 text-sm md:text-base flex items-center gap-1.5 mb-3">
                <Smile className="w-5 h-5 text-amber-500 animate-bounce" />
                {currentPage.choicePrompt}
              </h3>

              <div className="flex flex-col gap-2">
                {currentPage.choices?.map((choice, idx) => (
                  <button
                    key={idx}
                    id={`choice-btn-${idx}`}
                    onClick={() => handleChoiceClick(choice, idx)}
                    className={`w-full text-left p-3 rounded-xl border-2 font-bold text-xs md:text-sm transition flex justify-between items-center ${
                      selectedChoiceIndex === idx
                        ? 'bg-amber-100 border-amber-400 text-amber-950 shadow-sm ring-2 ring-amber-200'
                        : 'bg-white border-slate-100 hover:bg-slate-100 text-slate-700 hover:scale-[1.01]'
                    }`}
                  >
                    <span>{choice}</span>
                    {selectedChoiceIndex === idx && <Star className="w-4 h-4 fill-amber-400 text-amber-500 animate-pulse" />}
                  </button>
                ))}
              </div>

              {/* Bubbly validation cloud feedback overlay */}
              {choiceFeedback && (
                <div id="choice-feedback-bubble" className="mt-3 p-3 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl text-emerald-900 font-semibold text-xs md:text-sm shadow-sm flex items-start gap-2 animate-fade-in">
                  <span className="text-xl">🌟</span>
                  <div>
                    <span className="font-bold text-emerald-950">Great job! </span>
                    {choiceFeedback}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Footer Navigation Buttons */}
      <div className="flex items-center justify-between gap-4 mt-6 relative z-10">
        <button
          id="btn-prev-page"
          onClick={handlePrevPage}
          disabled={currentPageIndex === 0}
          className={`flex items-center gap-2 border-2 px-5 py-3 rounded-full font-bold text-sm shadow-sm transition active:scale-95 ${
            currentPageIndex === 0
              ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-50'
              : 'bg-white border-amber-200 hover:bg-amber-100 text-amber-950'
          }`}
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Page counter bookmark */}
        <div className="bg-amber-950 text-white font-extrabold px-5 py-2.5 rounded-full text-xs md:text-sm shadow-md">
          📖 Page {currentPageIndex + 1} of {story.pages.length}
        </div>

        <button
          id="btn-next-page"
          onClick={handleNextPage}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white font-extrabold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition active:scale-95 text-sm"
        >
          {currentPageIndex === story.pages.length - 1 ? (
            <>Finish Story! 🎉</>
          ) : (
            <>Next Page <ArrowRight className="w-4 h-4" /></>
          )}
        </button>
      </div>
    </div>
  );
}
