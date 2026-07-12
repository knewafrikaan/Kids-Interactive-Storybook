/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VocabularyWord {
  word: string;
  definition: string;
  emoji: string;
  soundType: 'sparkle' | 'bounce' | 'beep' | 'giggle' | 'fanfare';
}

export interface StoryPage {
  text: string;
  illustrationEmoji: string;
  highlightWords: VocabularyWord[];
  choicePrompt?: string;
  choices?: string[];
  choiceFeedback?: Record<string, string>; // Maps choice index or text to response
}

export interface Story {
  id: string;
  title: string;
  author: string;
  coverEmoji: string;
  setting: string;
  theme: string;
  pages: StoryPage[];
  isCustom?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlockedAt?: string;
}
