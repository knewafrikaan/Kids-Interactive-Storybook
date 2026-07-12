/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, Lock, Sparkles, Smile } from 'lucide-react';
import { ALL_ACHIEVEMENTS } from '../data';
import { playSparkleSound } from '../lib/audioEffects';

interface StickerBookProps {
  unlockedStickerIds: string[];
}

export default function StickerBook({ unlockedStickerIds }: StickerBookProps) {
  const percentUnlocked = Math.round((unlockedStickerIds.length / ALL_ACHIEVEMENTS.length) * 100);

  const handleStickerClick = (isUnlocked: boolean) => {
    if (isUnlocked) {
      playSparkleSound();
    }
  };

  return (
    <div id="sticker-book-section" className="bg-pink-50/50 p-6 rounded-3xl border-4 border-pink-200">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-pink-900 flex items-center gap-2">
            <Award className="w-8 h-8 text-pink-500 animate-bounce" />
            My Magical Sticker Book
          </h2>
          <p className="text-pink-700/80 text-sm">Earn adorable stickers by reading and playing games!</p>
        </div>
        <div className="bg-white/80 border-2 border-pink-200 px-4 py-2 rounded-2xl shadow-sm text-center">
          <div className="text-xs font-bold text-pink-600 uppercase tracking-wider">Progress</div>
          <div className="text-2xl font-black text-pink-700">{unlockedStickerIds.length} / {ALL_ACHIEVEMENTS.length}</div>
          <div className="w-24 h-1.5 bg-pink-100 rounded-full mt-1 overflow-hidden mx-auto">
            <div 
              className="h-full bg-pink-500 rounded-full transition-all duration-500" 
              style={{ width: `${percentUnlocked}%` }}
            />
          </div>
        </div>
      </div>

      {unlockedStickerIds.length === 0 ? (
        <div className="bg-white/90 rounded-2xl p-8 border-2 border-pink-100 text-center shadow-sm">
          <Smile className="w-12 h-12 text-pink-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-pink-800">Your Sticker Book is Empty!</h3>
          <p className="text-pink-600/80 text-sm max-w-md mx-auto mt-1">
            Don't worry! Read a classic story, highlight a sparkling word, or paint a picture on the drawing board to earn your very first sticker badge!
          </p>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-pink-100/30 to-pink-500/5 rounded-2xl p-4 md:p-6 border-2 border-pink-100 shadow-inner">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ALL_ACHIEVEMENTS.map((sticker) => {
              const isUnlocked = unlockedStickerIds.includes(sticker.id);
              return (
                <div
                  key={sticker.id}
                  id={`sticker-card-${sticker.id}`}
                  onClick={() => handleStickerClick(isUnlocked)}
                  className={`flex flex-col items-center justify-between p-4 rounded-2xl border-2 transition text-center cursor-pointer relative overflow-hidden ${
                    isUnlocked
                      ? 'bg-white border-pink-300 hover:scale-105 hover:shadow-md active:scale-95'
                      : 'bg-pink-100/50 border-pink-100 opacity-60'
                  }`}
                >
                  {isUnlocked && (
                    <span className="absolute top-1 right-1 text-yellow-400 animate-pulse">
                      <Sparkles className="w-4 h-4" />
                    </span>
                  )}

                  <div className="flex flex-col items-center gap-2">
                    {/* Badge Icon */}
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-4xl shadow-inner relative ${
                        isUnlocked
                          ? 'bg-gradient-to-br from-amber-100 to-pink-100 border-2 border-amber-300 animate-pulse'
                          : 'bg-slate-200 border border-slate-300 text-slate-400'
                      }`}
                    >
                      {isUnlocked ? (
                        sticker.emoji
                      ) : (
                        <Lock className="w-6 h-6 text-slate-400" />
                      )}
                    </div>

                    <h4 className={`text-sm font-bold mt-2 ${isUnlocked ? 'text-pink-900' : 'text-slate-500'}`}>
                      {sticker.title}
                    </h4>
                    <p className={`text-[11px] leading-tight mt-1 ${isUnlocked ? 'text-pink-700/80' : 'text-slate-400'}`}>
                      {sticker.description}
                    </p>
                  </div>

                  {/* Unlock Indicator Footer */}
                  <div className="mt-4 w-full">
                    {isUnlocked ? (
                      <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Unlocked!
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold text-slate-400 italic">
                        Locked
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      {percentUnlocked === 100 && (
        <div className="mt-6 p-4 bg-amber-50 rounded-2xl border-2 border-amber-300 text-center animate-bounce shadow-sm">
          <span className="text-2xl mr-2">👑</span>
          <span className="font-extrabold text-amber-800">Amazing! You are an Honorary Master Storyteller!</span>
          <p className="text-amber-700 text-xs mt-1">You unlocked 100% of the magical stickers. Keep learning and creating!</p>
        </div>
      )}
    </div>
  );
}
