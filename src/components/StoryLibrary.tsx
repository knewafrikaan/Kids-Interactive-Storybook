/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Sparkles, Star, Layers, RefreshCw } from 'lucide-react';
import { Story } from '../types';
import { playSparkleSound } from '../lib/audioEffects';

interface StoryLibraryProps {
  stories: Story[];
  onSelectStory: (story: Story) => void;
  onNavigateToCreator: () => void;
}

export default function StoryLibrary({ stories, onSelectStory, onNavigateToCreator }: StoryLibraryProps) {
  const [filter, setFilter] = useState<'all' | 'classic' | 'custom'>('all');

  const filteredStories = stories.filter((story) => {
    if (filter === 'classic') return !story.isCustom;
    if (filter === 'custom') return story.isCustom;
    return true;
  });

  const handleBookSelect = (story: Story) => {
    playSparkleSound();
    onSelectStory(story);
  };

  return (
    <div id="story-library-section" className="bg-emerald-50/50 p-6 rounded-3xl border-4 border-emerald-200">
      
      {/* Catalog Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-emerald-950 flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-emerald-600" />
            The Magical Bookshelf
          </h2>
          <p className="text-emerald-800/80 text-sm">Select a story card from the bookshelf to start your reading adventure!</p>
        </div>
        
        {/* Create Story Promo shortcut */}
        <button
          id="btn-shortcut-creator"
          onClick={() => {
            playSparkleSound();
            onNavigateToCreator();
          }}
          className="flex items-center gap-1.5 bg-gradient-to-r from-sky-400 to-indigo-400 hover:from-sky-500 hover:to-indigo-500 text-white font-black px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition active:scale-95 text-xs md:text-sm self-start md:self-auto"
        >
          <Sparkles className="w-4 h-4" /> Craft a Custom Story!
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          id="filter-all"
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-full font-bold text-xs md:text-sm transition flex items-center gap-1.5 border-2 ${
            filter === 'all'
              ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
              : 'bg-white border-emerald-100 hover:bg-emerald-50 text-emerald-900'
          }`}
        >
          <Layers className="w-4 h-4" /> All Stories ({stories.length})
        </button>
        <button
          id="filter-classic"
          onClick={() => setFilter('classic')}
          className={`px-4 py-2 rounded-full font-bold text-xs md:text-sm transition flex items-center gap-1.5 border-2 ${
            filter === 'classic'
              ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
              : 'bg-white border-emerald-100 hover:bg-emerald-50 text-emerald-900'
          }`}
        >
          📖 Classic Tales ({stories.filter(s => !s.isCustom).length})
        </button>
        <button
          id="filter-custom"
          onClick={() => setFilter('custom')}
          className={`px-4 py-2 rounded-full font-bold text-xs md:text-sm transition flex items-center gap-1.5 border-2 ${
            filter === 'custom'
              ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
              : 'bg-white border-emerald-100 hover:bg-emerald-50 text-emerald-900'
          }`}
        >
          ✨ Custom Tales ({stories.filter(s => s.isCustom).length})
        </button>
      </div>

      {/* Grid of Books */}
      {filteredStories.length === 0 ? (
        <div className="bg-white/95 rounded-2xl p-10 border-2 border-emerald-100 text-center shadow-sm">
          <BookOpen className="w-12 h-12 text-emerald-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-emerald-800">No Stories Found!</h3>
          {filter === 'custom' ? (
            <div className="mt-2">
              <p className="text-emerald-700/80 text-sm max-w-sm mx-auto">
                You haven't crafted any custom AI adventures yet. Tap the button below to wave your magic wand!
              </p>
              <button
                id="btn-library-create-now"
                onClick={onNavigateToCreator}
                className="mt-4 inline-flex items-center gap-2 bg-sky-400 hover:bg-sky-500 text-white font-extrabold px-5 py-2 rounded-full text-xs shadow-sm"
              >
                Create One Now!
              </button>
            </div>
          ) : (
            <p className="text-emerald-700/80 text-sm mt-1">Check back later or click the Magic Story Wand!</p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStories.map((story) => (
            <div
              key={story.id}
              id={`book-card-${story.id}`}
              onClick={() => handleBookSelect(story)}
              className="group bg-white rounded-2xl border-4 border-emerald-100/80 overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.03] active:scale-98 cursor-pointer transition-all duration-300 flex flex-col justify-between"
            >
              {/* Upper Cover Panel */}
              <div className="p-6 bg-gradient-to-br from-emerald-50/50 to-teal-50/20 flex flex-col items-center border-b border-slate-100 text-center relative">
                {story.isCustom && (
                  <span className="absolute top-2 right-2 text-[10px] font-black uppercase tracking-wider text-sky-700 bg-sky-50 border border-sky-300 px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse shadow-sm">
                    <Star className="w-2.5 h-2.5 fill-sky-400 text-sky-500" /> AI Magic
                  </span>
                )}
                
                {/* Big floating cover emoji */}
                <div className="text-6xl my-2 group-hover:scale-115 group-hover:rotate-2 transition duration-300 select-none drop-shadow-md">
                  {story.coverEmoji}
                </div>
                
                <h3 className="text-lg font-extrabold text-emerald-950 mt-3 group-hover:text-emerald-700 transition leading-snug">
                  {story.title}
                </h3>
                <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">
                  By {story.author}
                </p>
              </div>

              {/* Lower Metadata Panel */}
              <div className="p-4 bg-slate-50 flex flex-col gap-2 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">Setting:</span>
                  <span className="text-emerald-800 truncate max-w-[150px] font-bold">📍 {story.setting}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">Moral:</span>
                  <span className="text-indigo-800 truncate max-w-[150px] font-bold">❤️ {story.theme}</span>
                </div>
                
                {/* Pages tag count */}
                <div className="mt-3 pt-3 border-t border-slate-100/70 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">Length</span>
                  <span className="text-xs bg-emerald-100 text-emerald-900 font-extrabold px-3 py-1 rounded-full border border-emerald-200 shadow-inner">
                    {story.pages.length} Pages
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
