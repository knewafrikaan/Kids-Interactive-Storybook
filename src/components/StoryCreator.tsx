/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Wand2, ArrowRight, BookOpen, AlertCircle } from 'lucide-react';
import { Story } from '../types';
import { playSparkleSound, playBounceSound } from '../lib/audioEffects';

interface StoryCreatorProps {
  onStoryCreated: (story: Story) => void;
  onUnlockAchievement: (id: string) => void;
}

const COMPANIONS = [
  { id: 'anansi', label: 'Anansi the Spider', emoji: '🕷️' },
  { id: 'lulu-lion', label: 'Lulu the Lion Cub', emoji: '🦁' },
  { id: 'tembo-elephant', label: 'Tembo the Baby Elephant', emoji: '🐘' },
  { id: 'rafiki-giraffe', label: 'Rafiki the Giraffe', emoji: '🦒' },
  { id: 'chika-chameleon', label: 'Chika the Chameleon', emoji: '🦎' },
  { id: 'kofi-tortoise', label: 'Kofi the Tortoise', emoji: '🐢' },
];

const SETTINGS = [
  { id: 'savannah', label: 'Golden Savannah', emoji: '🌾' },
  { id: 'serengeti', label: 'Serengeti Grasslands', emoji: '🌍' },
  { id: 'rainforest', label: 'Whispering Rainforest', emoji: '🌳' },
  { id: 'kilimanjaro', label: 'Kilimanjaro Foothills', emoji: '🏔️' },
  { id: 'accra-market', label: 'Accra Craft Market', emoji: '🧺' },
];

const THEMES = [
  { id: 'ubuntu', label: 'Ubuntu (Unity & Sharing)', emoji: '🤝' },
  { id: 'patience', label: 'Patience & Politeness', emoji: '⏳' },
  { id: 'creativity', label: 'Creativity & Weaving', emoji: '🧵' },
  { id: 'bravery', label: 'Brave Exploration', emoji: '🦁' },
];

const LOADING_STEPS = [
  "Tuning the joyful djembe drums... 🥁",
  "Calling the gentle savannah breeze... 🍃",
  "Gathering scrumptious ripe mangoes... 🥭",
  "Spinning Anansi's rainbow kente threads... 🕷️🧵",
  "Listening to the wise Griot storytelling elders... 🗣️📖"
];

export default function StoryCreator({ onStoryCreated, onUnlockAchievement }: StoryCreatorProps) {
  const [childName, setChildName] = useState('');
  const [selectedCompanion, setSelectedCompanion] = useState('anansi');
  const [selectedSetting, setSelectedSetting] = useState('savannah');
  const [selectedTheme, setSelectedTheme] = useState('ubuntu');
  
  const [loading, setLoading] = useState(false);
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Rotate loading step captions
  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setLoadingTextIndex((prev) => (prev + 1) % LOADING_STEPS.length);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleCompanionSelect = (id: string) => {
    setSelectedCompanion(id);
    playBounceSound();
  };

  const handleSettingSelect = (id: string) => {
    setSelectedSetting(id);
    playBounceSound();
  };

  const handleThemeSelect = (id: string) => {
    setSelectedTheme(id);
    playBounceSound();
  };

  // Immediate Offline Fallback Generator
  const generateOfflineStory = (name: string, compId: string, setIndex: string, themeId: string): Story => {
    const compInfo = COMPANIONS.find(c => c.id === compId) || COMPANIONS[0];
    const setInfo = SETTINGS.find(s => s.id === setIndex) || SETTINGS[0];
    const themeInfo = THEMES.find(t => t.id === themeId) || THEMES[0];

    return {
      id: `custom-offline-${Date.now()}`,
      title: `${name} and ${compInfo.label}'s Great Safari`,
      author: "Magic Griot Wand",
      coverEmoji: compInfo.emoji,
      setting: setInfo.label,
      theme: themeInfo.label,
      isCustom: true,
      pages: [
        {
          text: `One sunny day, ${name} wandered into the ${setInfo.label}. Suddenly, ${name} met a friendly ${compInfo.label} holding a shimmering golden bead of wisdom!`,
          illustrationEmoji: `${compInfo.emoji}${setInfo.emoji}🟢`,
          highlightWords: [
            {
              word: "shimmering",
              definition: "Shining warmly like the sunset over the beautiful grasslands!",
              emoji: "✨",
              soundType: "sparkle"
            },
            {
              word: "wisdom",
              definition: "Smart lessons learned from our families and clever elders!",
              emoji: "👵",
              soundType: "giggle"
            }
          ],
          choicePrompt: `What should ${name} say to the friendly ${compInfo.label}?`,
          choices: [
            `"Jambo! Let us explore together!"`,
            `"What a spectacular bead of wisdom!"`
          ],
          choiceFeedback: {
            [`"Jambo! Let us explore together!"`]: "Hooray! The companion leaps with delight and teaches you a joyful greeting dance!",
            [`"What a spectacular bead of wisdom!"`]: "The companion beams with pride and shares a sweet mango with you!"
          }
        },
        {
          text: `The ${compInfo.label} wanted to share the bead, but a cheeky little monkey took it and scrambled up a giant whispering Baobab tree!`,
          illustrationEmoji: "🐒🌳🟢",
          highlightWords: [
            {
              word: "scrambled",
              definition: "Climbed extremely fast using all hands and feet!",
              emoji: "🏃",
              soundType: "bounce"
            }
          ],
          choicePrompt: "Oh no! How should they get the bead back?",
          choices: [
            "Sing a peaceful savannah song to make the monkey sleepy",
            "Offer the monkey a scrumptious sweet banana"
          ],
          choiceFeedback: {
            "Sing a peaceful savannah song to make the monkey sleepy": "Zzz! The sweet melody relaxes the monkey, who gently drops the bead into your hands!",
            "Offer the monkey a scrumptious sweet banana": "Yum! The monkey happily swaps the bead for the delicious golden banana!"
          }
        },
        {
          text: `With the wisdom bead safe, they placed it in a traditional bowl. Out came a bunch of magical dancing butterflies! They knew that ${themeInfo.label} brought great unity to everyone.`,
          illustrationEmoji: "🥣🦋✨",
          highlightWords: [
            {
              word: "magical",
              definition: "Having special, beautiful powers that make wonderful things happen!",
              emoji: "🔮",
              soundType: "sparkle"
            }
          ],
          choicePrompt: "The colorful butterflies are dancing! Can you hum a rhythm for them?",
          choices: [
            "Hum-drum-drum-beat!",
            "Chirp-chirp-chirp!"
          ],
          choiceFeedback: {
            "Hum-drum-drum-beat!": "Awesome! The butterflies flap their wings in perfect rhythm with your drumming voice!",
            "Chirp-chirp-chirp!": "Chirp! You sound like a baby cheetah! The butterflies flutter in lovely circles!"
          }
        },
        {
          text: `Together, ${name} and the ${compInfo.label} held hands and danced back to the village. They promised to always practice ${themeInfo.label}. The ${setInfo.label} was full of song.`,
          illustrationEmoji: `🤝${compInfo.emoji}🏡`,
          highlightWords: [
            {
              word: "together",
              definition: "In complete unity and friendship, because 'I am because we are'!",
              emoji: "✊",
              soundType: "fanfare"
            }
          ],
          choicePrompt: "You made it back! Choose your honorary griot badge!",
          choices: [
            "The Ubuntu Sharing Badge!",
            "The Savannah Pathfinder Star!"
          ],
          choiceFeedback: {
            "The Ubuntu Sharing Badge!": "Wonderful! Sharing is the greatest African superpower! Check your Sticker Book!",
            "The Savannah Pathfinder Star!": "Excellent! You navigated the beautiful wild trails perfectly!"
          }
        }
      ]
    };
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!childName.trim()) {
      playBounceSound();
      setError("Please type a child's name first!");
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingTextIndex(0);
    playSparkleSound();

    const payload = {
      childName: childName.trim(),
      companion: COMPANIONS.find(c => c.id === selectedCompanion)?.label || "companion",
      setting: SETTINGS.find(s => s.id === selectedSetting)?.label || "setting",
      theme: THEMES.find(t => t.id === selectedTheme)?.label || "sharing",
    };

    try {
      const response = await fetch("/api/generate-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Server could not generate story.");
      }

      const generatedStory: Story = await response.json();
      
      // Post-process to ensure IDs and types are valid
      const finalizedStory: Story = {
        ...generatedStory,
        id: `custom-ai-${Date.now()}`,
        author: "AI Magic Wand",
        isCustom: true,
        coverEmoji: COMPANIONS.find(c => c.id === selectedCompanion)?.emoji || "📖",
        setting: payload.setting,
        theme: payload.theme,
      };

      onStoryCreated(finalizedStory);
      onUnlockAchievement('create_story');
    } catch (err: any) {
      console.warn("AI Generation failed or is offline. Using local custom magic engine...", err);
      // Fallback programmatically so the child NEVER sees a failure state
      setTimeout(() => {
        const localStory = generateOfflineStory(
          childName.trim(),
          selectedCompanion,
          selectedSetting,
          selectedTheme
        );
        onStoryCreated(localStory);
        onUnlockAchievement('create_story');
        setLoading(false);
      }, 1500);
    } finally {
      // Don't turn off loading on error because the fallback sets loading to false asynchronously
    }
  };

  return (
    <div id="story-creator-section" className="bg-sky-50/50 p-6 rounded-3xl border-4 border-sky-200">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-sky-900 flex items-center gap-2">
          <Wand2 className="w-8 h-8 text-sky-500 animate-pulse" />
          The AI Magic Story Wand
        </h2>
        <p className="text-sky-700/80 text-sm">Design a completely custom, interactive reading adventure with your own hero!</p>
      </div>

      {loading ? (
        <div className="bg-white/90 rounded-2xl p-12 border-2 border-sky-100 flex flex-col items-center justify-center text-center shadow-sm min-h-[350px]">
          {/* Fun magical loaders */}
          <div className="relative w-24 h-24 mb-6">
            <span className="absolute inset-0 flex items-center justify-center text-5xl animate-bounce">
              🪄
            </span>
            <span className="absolute top-0 right-0 text-2xl animate-ping duration-1000">
              ✨
            </span>
            <span className="absolute bottom-0 left-0 text-xl animate-pulse">
              ⭐
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-sky-950 animate-pulse">Casting Story Spell...</h3>
          <p className="text-sky-700 font-semibold text-sm mt-3 px-4 py-1 bg-sky-50 rounded-full border border-sky-100 animate-fade-in max-w-md">
            {LOADING_STEPS[loadingTextIndex]}
          </p>
          <p className="text-slate-400 text-xs mt-4">This takes about 10 seconds of magical thinking!</p>
        </div>
      ) : (
        <form onSubmit={handleGenerate} className="space-y-6">
          {/* Child Name */}
          <div className="bg-white p-5 rounded-2xl border-2 border-sky-100 shadow-sm">
            <label htmlFor="child-name-input" className="block text-sm font-bold text-sky-950 mb-2">
              👤 Who is the main star of our story?
            </label>
            <input
              id="child-name-input"
              type="text"
              placeholder="Enter child's name (e.g. Leo, Mia, Oliver)..."
              value={childName}
              onChange={(e) => {
                setChildName(e.target.value);
                if (error) setError(null);
              }}
              maxLength={20}
              className="w-full px-4 py-3 rounded-xl border-2 border-sky-100 focus:border-sky-400 focus:outline-none font-semibold text-slate-800 placeholder-slate-400 text-sm transition"
            />
            {error && (
              <p className="text-rose-500 font-semibold text-xs mt-2 flex items-center gap-1 animate-pulse">
                <AlertCircle className="w-3.5 h-3.5" /> {error}
              </p>
            )}
          </div>

          {/* Grid Deck selection (Companions) */}
          <div className="bg-white p-5 rounded-2xl border-2 border-sky-100 shadow-sm">
            <span className="block text-sm font-bold text-sky-950 mb-3">🐱 Choose a magical hero companion:</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {COMPANIONS.map((companion) => (
                <button
                  key={companion.id}
                  id={`companion-card-${companion.id}`}
                  type="button"
                  onClick={() => handleCompanionSelect(companion.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition ${
                    selectedCompanion === companion.id
                      ? 'bg-sky-50 border-sky-400 text-sky-950 scale-105 shadow-sm font-bold'
                      : 'bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-700 hover:scale-102 font-medium'
                  }`}
                >
                  <span className="text-3xl mb-1">{companion.emoji}</span>
                  <span className="text-[11px] whitespace-nowrap">{companion.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Grid Deck selection (Settings) */}
          <div className="bg-white p-5 rounded-2xl border-2 border-sky-100 shadow-sm">
            <span className="block text-sm font-bold text-sky-950 mb-3">🪐 Where should the adventure take place?</span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {SETTINGS.map((setting) => (
                <button
                  key={setting.id}
                  id={`setting-card-${setting.id}`}
                  type="button"
                  onClick={() => handleSettingSelect(setting.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition ${
                    selectedSetting === setting.id
                      ? 'bg-sky-50 border-sky-400 text-sky-950 scale-105 shadow-sm font-bold'
                      : 'bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-700 hover:scale-102 font-medium'
                  }`}
                >
                  <span className="text-3xl mb-1">{setting.emoji}</span>
                  <span className="text-[11px] whitespace-nowrap">{setting.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Grid Deck selection (Themes) */}
          <div className="bg-white p-5 rounded-2xl border-2 border-sky-100 shadow-sm">
            <span className="block text-sm font-bold text-sky-950 mb-3">❤️ What kind of lesson should they learn?</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  id={`theme-card-${theme.id}`}
                  type="button"
                  onClick={() => handleThemeSelect(theme.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition ${
                    selectedTheme === theme.id
                      ? 'bg-sky-50 border-sky-400 text-sky-950 scale-105 shadow-sm font-bold'
                      : 'bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-700 hover:scale-102 font-medium'
                  }`}
                >
                  <span className="text-3xl mb-1">{theme.emoji}</span>
                  <span className="text-[11px] whitespace-nowrap">{theme.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Trigger Button */}
          <div className="flex justify-center pt-2">
            <button
              id="magic-generate-btn"
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-sky-400 to-indigo-400 hover:from-sky-500 hover:to-indigo-500 text-white font-extrabold text-base px-8 py-4 rounded-full shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 duration-150"
            >
              <Sparkles className="w-5 h-5" />
              Craft My Magical Book!
              <ArrowRight className="w-5 h-5 ml-1 animate-pulse" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
