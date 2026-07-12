/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BookOpen, Wand2, Palette, Award, Sparkles, Star, Smile, X, Volume2, VolumeX, Music } from 'lucide-react';
import { Story, Achievement } from './types';
import { CLASSIC_STORIES, ALL_ACHIEVEMENTS } from './data';
import BookViewer from './components/BookViewer';
import StoryCreator from './components/StoryCreator';
import DrawingCanvas from './components/DrawingCanvas';
import StickerBook from './components/StickerBook';
import StoryLibrary from './components/StoryLibrary';
import { playSparkleSound, playFanfareSound, startBackgroundJingle, stopBackgroundJingle } from './lib/audioEffects';

export default function App() {
  const [activeTab, setActiveTab] = useState<'library' | 'creator' | 'canvas' | 'stickers'>('library');
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [stories, setStories] = useState<Story[]>(CLASSIC_STORIES);
  const [unlockedStickerIds, setUnlockedStickerIds] = useState<string[]>([]);
  
  // Auto-Read mode state
  const [autoRead, setAutoRead] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('custom_storybook_autoread');
      return stored === 'true';
    } catch {
      return false;
    }
  });

  // Background Music state
  const [bgMusic, setBgMusic] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('custom_storybook_bgmusic');
      return stored === null ? true : stored === 'true';
    } catch {
      return true;
    }
  });

  // Custom Toast notification states for sticker unlocks
  const [showToast, setShowToast] = useState(false);
  const [activeToastSticker, setActiveToastSticker] = useState<Achievement | null>(null);

  // Sync Auto-Read toggle to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('custom_storybook_autoread', String(autoRead));
    } catch (e) {
      console.error("Local storage saving error for autoread:", e);
    }
  }, [autoRead]);

  // Sync Background Music toggle to localStorage & start/stop audio
  useEffect(() => {
    try {
      localStorage.setItem('custom_storybook_bgmusic', String(bgMusic));
    } catch (e) {
      console.error("Local storage saving error for bgmusic:", e);
    }

    if (bgMusic) {
      startBackgroundJingle();
    } else {
      stopBackgroundJingle();
    }
  }, [bgMusic]);

  // Handle first user interaction to unlock browser autoplay restrictions for bg music
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (bgMusic) {
        startBackgroundJingle();
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [bgMusic]);

  // Load custom stories and achievements from localStorage on mount
  useEffect(() => {
    try {
      const storedCustomStories = localStorage.getItem('custom_storybook_stories');
      if (storedCustomStories) {
        const parsed: Story[] = JSON.parse(storedCustomStories);
        setStories([...CLASSIC_STORIES, ...parsed]);
      }
      
      const storedAchievements = localStorage.getItem('custom_storybook_achievements');
      if (storedAchievements) {
        setUnlockedStickerIds(JSON.parse(storedAchievements));
      }
    } catch (e) {
      console.error("Local storage loading error:", e);
    }
  }, []);

  // Unlock achievement logic
  const handleUnlockAchievement = (id: string) => {
    if (unlockedStickerIds.includes(id)) return; // Already unlocked
    
    const achievement = ALL_ACHIEVEMENTS.find(a => a.id === id);
    if (!achievement) return;

    const updated = [...unlockedStickerIds, id];
    setUnlockedStickerIds(updated);
    localStorage.setItem('custom_storybook_achievements', JSON.stringify(updated));

    // Show achievement celebration pop-up toast
    setActiveToastSticker(achievement);
    setShowToast(true);
    
    // Play celebratory sound!
    if (id === 'first_story') {
      playFanfareSound();
    } else {
      playSparkleSound();
    }

    // Auto-dismiss toast after 5 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 5000);
  };

  // Callback when a story is generated
  const handleStoryCreated = (newStory: Story) => {
    // Save to local state
    const updatedCustom = stories.filter(s => s.isCustom);
    const newCustomList = [...updatedCustom, newStory];
    
    // Save to localStorage
    localStorage.setItem('custom_storybook_stories', JSON.stringify(newCustomList));
    
    setStories([...CLASSIC_STORIES, ...newCustomList]);
    
    // Immediately open the new story in book mode!
    setSelectedStory(newStory);
    setActiveTab('library');
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      
      {/* Dynamic Toast Celebration Banner */}
      {showToast && activeToastSticker && (
        <div 
          id="sticker-toast-banner"
          className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md bg-white border-4 border-pink-300 rounded-3xl p-4 shadow-2xl flex items-center gap-4 animate-bounce border-double"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-pink-100 rounded-full border-2 border-amber-300 flex items-center justify-center text-3xl shrink-0 shadow-inner relative">
            <span className="absolute -top-1.5 -right-1.5 text-yellow-400 animate-spin text-sm">⭐</span>
            {activeToastSticker.emoji}
          </div>
          <div className="flex-1">
            <span className="text-[10px] font-black text-pink-600 uppercase tracking-wider block">🎉 New Sticker Unlocked!</span>
            <h4 className="text-sm font-bold text-slate-900 leading-tight">{activeToastSticker.title}</h4>
            <p className="text-xs text-slate-500 leading-tight mt-0.5">{activeToastSticker.description}</p>
          </div>
          <button 
            id="close-toast-btn"
            onClick={() => setShowToast(false)} 
            className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Branding Header */}
      <header className="bg-white border-b-2 border-slate-100 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Logo with clean typography */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { setSelectedStory(null); setActiveTab('library'); }}>
            <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center text-2xl border border-emerald-200">
              📖
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1">
                <span>Magical Storybook</span>
                <span className="text-[10px] bg-amber-100 border border-amber-300 text-amber-900 font-extrabold px-1.5 py-0.5 rounded-full animate-pulse">Early Reader</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Interactive Learn-To-Read Lab</p>
            </div>
          </div>

          {/* Navigation Controls Wrapper */}
          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
            
            {/* Kid-friendly Auto-Read and Music Toggle Controls */}
            <div className="flex flex-wrap items-center gap-3">
              
              {/* Kid-friendly Auto-Read Toggle Pill */}
              <div className="flex items-center gap-2 bg-slate-50 border-2 border-slate-100 px-3.5 py-1.5 rounded-2xl shadow-inner select-none">
                <span className="flex items-center gap-1.5 text-xs font-black text-slate-700">
                  {autoRead ? (
                    <Volume2 className="w-4 h-4 text-emerald-500 animate-bounce" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-slate-400" />
                  )}
                  Auto-Read
                </span>
                <button
                  id="btn-autoread-toggle"
                  onClick={() => {
                    setAutoRead(!autoRead);
                    playSparkleSound();
                  }}
                  className={`w-11 h-6 flex items-center rounded-full p-0.5 cursor-pointer transition-colors duration-300 focus:outline-none ${
                    autoRead ? 'bg-emerald-500 border border-emerald-600' : 'bg-slate-300 border border-slate-400'
                  }`}
                  aria-label="Toggle Auto-Read"
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${
                      autoRead ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Kid-friendly Background Music Toggle Pill */}
              <div className="flex items-center gap-2 bg-slate-50 border-2 border-slate-100 px-3.5 py-1.5 rounded-2xl shadow-inner select-none">
                <span className="flex items-center gap-1.5 text-xs font-black text-slate-700">
                  <Music className={`w-4 h-4 ${bgMusic ? 'text-pink-500 animate-pulse' : 'text-slate-400'}`} />
                  Music
                </span>
                <button
                  id="btn-music-toggle"
                  onClick={() => {
                    setBgMusic(!bgMusic);
                    playSparkleSound();
                  }}
                  className={`w-11 h-6 flex items-center rounded-full p-0.5 cursor-pointer transition-colors duration-300 focus:outline-none ${
                    bgMusic ? 'bg-pink-500 border border-pink-600' : 'bg-slate-300 border border-slate-400'
                  }`}
                  aria-label="Toggle Background Music"
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${
                      bgMusic ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

            </div>

            {/* Touch-friendly Big Friendly Navigation Tabs */}
            <nav className="flex flex-wrap justify-center gap-2">
              <button
                id="tab-library"
                onClick={() => {
                  setSelectedStory(null);
                  setActiveTab('library');
                  playSparkleSound();
                }}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl font-black text-xs md:text-sm border-2 transition active:scale-95 ${
                  activeTab === 'library'
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                    : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <BookOpen className="w-4 h-4 text-emerald-500" />
                Bookshelf
              </button>
              <button
                id="tab-creator"
                onClick={() => {
                  setSelectedStory(null);
                  setActiveTab('creator');
                  playSparkleSound();
                }}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl font-black text-xs md:text-sm border-2 transition active:scale-95 ${
                  activeTab === 'creator'
                    ? 'bg-sky-50 border-sky-400 text-sky-950'
                    : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <Wand2 className="w-4 h-4 text-sky-500" />
                Magic Story Wand
              </button>
              <button
                id="tab-canvas"
                onClick={() => {
                  setSelectedStory(null);
                  setActiveTab('canvas');
                  playSparkleSound();
                }}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl font-black text-xs md:text-sm border-2 transition active:scale-95 ${
                  activeTab === 'canvas'
                    ? 'bg-amber-50 border-amber-400 text-amber-950'
                    : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <Palette className="w-4 h-4 text-amber-500" />
                Drawing Board
              </button>
              <button
                id="tab-stickers"
                onClick={() => {
                  setSelectedStory(null);
                  setActiveTab('stickers');
                  playSparkleSound();
                }}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl font-black text-xs md:text-sm border-2 transition active:scale-95 relative ${
                  activeTab === 'stickers'
                    ? 'bg-pink-50 border-pink-400 text-pink-950'
                    : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <Award className="w-4 h-4 text-pink-500" />
                Sticker Book
                {unlockedStickerIds.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-pink-500 text-white font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border border-white">
                    {unlockedStickerIds.length}
                  </span>
                )}
              </button>
            </nav>
          </div>

        </div>
      </header>

      {/* Main Work Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col justify-center">
        {selectedStory ? (
          /* Active reading book player overlay takes full center stage */
          <div className="animate-fade-in">
            <BookViewer
              story={selectedStory}
              onBackToLibrary={() => { setSelectedStory(null); setActiveTab('library'); }}
              onUnlockAchievement={handleUnlockAchievement}
              autoReadEnabled={autoRead}
            />
          </div>
        ) : (
          /* Active tab displays based on tab choice */
          <div className="transition-all duration-300">
            {activeTab === 'library' && (
              <div className="animate-fade-in">
                <StoryLibrary
                  stories={stories}
                  onSelectStory={setSelectedStory}
                  onNavigateToCreator={() => setActiveTab('creator')}
                />
              </div>
            )}
            
            {activeTab === 'creator' && (
              <div className="animate-fade-in">
                <StoryCreator
                  onStoryCreated={handleStoryCreated}
                  onUnlockAchievement={handleUnlockAchievement}
                />
              </div>
            )}
            
            {activeTab === 'canvas' && (
              <div className="animate-fade-in">
                <DrawingCanvas
                  onUnlockAchievement={handleUnlockAchievement}
                />
              </div>
            )}
            
            {activeTab === 'stickers' && (
              <div className="animate-fade-in">
                <StickerBook
                  unlockedStickerIds={unlockedStickerIds}
                />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Humble Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-400 font-bold uppercase tracking-wider">
        <p>✨ Created for Early Learners with Love & Magical Imagination ✨</p>
      </footer>
    </div>
  );
}
