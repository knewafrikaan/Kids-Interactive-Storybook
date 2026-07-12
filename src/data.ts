/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Story, Achievement } from './types';

export const CLASSIC_STORIES: Story[] = [
  {
    id: 'kofi-baobab',
    title: "Kofi and the Whispering Baobab",
    author: "African Folklore Studio",
    coverEmoji: "🌳",
    setting: "The Golden Savannah",
    theme: "Ubuntu (Sharing and Unity)",
    pages: [
      {
        text: "Kofi lived near a grand Baobab tree on the Golden Savannah. One warm day, the gentle wind made the ancient leaves whisper a sweet melody.",
        illustrationEmoji: "🌳☀️🧒✨",
        highlightWords: [
          {
            word: "grand",
            definition: "Very big, magnificent, and beautiful, like a giant natural castle!",
            emoji: "🏰",
            soundType: "bounce"
          },
          {
            word: "whisper",
            definition: "To speak in a soft, quiet breeze voice so only you can hear!",
            emoji: "🤫",
            soundType: "sparkle"
          }
        ],
        choicePrompt: "The Baobab tree hums a happy rhythm. What does the wind sound like?",
        choices: [
          "Swoosh-swish-whoosh!",
          "Bleep-bloop-beep!",
          "Clitter-clatter-boom!"
        ],
        choiceFeedback: {
          "Swoosh-swish-whoosh!": "Lovely! The leaves sway beautifully in the warm breeze, dancing with you!",
          "Bleep-bloop-beep!": "Beep! That sounds like a little robot got lost in the tree branch! Kofi giggles!",
          "Clitter-clatter-boom!": "Boom! That sounds like a thunderstorm, but today is peaceful and sunny!"
        }
      },
      {
        text: "Under the tree, Kofi found a basket of scrumptious ripe mangoes. He wanted to eat them all, but he saw his friend Amara looking very tired from fetching water.",
        illustrationEmoji: "🧺🥭👭💧",
        highlightWords: [
          {
            word: "scrumptious",
            definition: "Super delicious! So yummy that you want to lick your fingers!",
            emoji: "😋",
            soundType: "giggle"
          }
        ],
        choicePrompt: "What should Kofi do with the scrumptious golden mangoes?",
        choices: [
          "Keep them hidden in his little bag",
          "Share the sweet mangoes with Amara"
        ],
        choiceFeedback: {
          "Keep them hidden in his little bag": "Oh, hiding things makes Kofi feel lonely. Let's try practicing Ubuntu!",
          "Share the sweet mangoes with Amara": "Hooray! Sharing is Ubuntu! 'I am because we are,' Amara cheers with a big smile!"
        }
      },
      {
        text: "Amara took a juicy bite. She felt so energized she played a happy song on her Kalimba. Kofi's heart felt completely joyful. He knew sharing made everyone smile.",
        illustrationEmoji: "🎶🎹🍉💗",
        highlightWords: [
          {
            word: "joyful",
            definition: "Bursting with big bright smiles and super happy heartbeats!",
            emoji: "☀️",
            soundType: "fanfare"
          }
        ],
        choicePrompt: "Can you help Amara play the Kalimba? What sweet tune does it play?",
        choices: [
          "Plink-plonk-plunk!",
          "Roar-roar-grrr!",
          "Ribbit-ribbit-croak!"
        ],
        choiceFeedback: {
          "Plink-plonk-plunk!": "Plink-plonk! The sweet keys ring like crystal bells, making the birds sing along!",
          "Roar-roar-grrr!": "Oh my! You sound like a big lion cub! Amara giggles at your silly roar!",
          "Ribbit-ribbit-croak!": "Croak! Now a little frog is trying to play the kalimba! How funny!"
        }
      },
      {
        text: "All the village children gathered under the Baobab to dance. Together, they celebrated Ubuntu. The Golden Savannah was filled with love, laughter, and sweet rhythms.",
        illustrationEmoji: "🧒🤝🦒🌟",
        highlightWords: [
          {
            word: "celebrated",
            definition: "Cheered, danced, and played together to show how happy we are!",
            emoji: "🎉",
            soundType: "fanfare"
          }
        ],
        choicePrompt: "You completed the story! What honorary sticker did you earn?",
        choices: [
          "The Ubuntu Sharing Star!",
          "The Great Safari Medal!",
          "The Deep Sea Diver Badge!"
        ],
        choiceFeedback: {
          "The Ubuntu Sharing Star!": "Yes! You are a sharing star! This goes straight to your Sticker Book!",
          "The Great Safari Medal!": "They explored a lot, but sharing was the real magic today! Here is your star!",
          "The Deep Sea Diver Badge!": "Under the sea? Silly! Kofi lives on the sunny Savannah, but he loves your imagination!"
        }
      }
    ]
  },
  {
    id: 'anansi-kente',
    title: "Anansi and the Magic Kente",
    author: "Ashanti Folk Studios",
    coverEmoji: "🕷️",
    setting: "The Whispering Rainforest",
    theme: "Creativity and Cleverness",
    pages: [
      {
        text: "Anansi the Spider was famous for being very clever. Today, he found a shimmering bundle of threads glowing like a rainbow in the Whispering Rainforest.",
        illustrationEmoji: "🌳🕷️🌈✨",
        highlightWords: [
          {
            word: "clever",
            definition: "Quick-thinking, smart, and wonderful at solving tricky puzzles!",
            emoji: "💡",
            soundType: "beep"
          },
          {
            word: "shimmering",
            definition: "Shining with a soft, sparkly, magical light that dances around!",
            emoji: "✨",
            soundType: "sparkle"
          }
        ],
        choicePrompt: "Help Anansi start his loom! Tap the magic thread. What sound does it make?",
        choices: [
          "Zzzz-weave-whirr!",
          "Quack-quack-quack!",
          "Toot-toot-honk!"
        ],
        choiceFeedback: {
          "Zzzz-weave-whirr!": "Perfect! Anansi's spinnerette starts spinning beautiful patterns!",
          "Quack-quack-quack!": "Quack? Anansi thinks he has a duck caught in his loom! He giggles!",
          "Toot-toot-honk!": "Honk! That sounds like a truck! Anansi spins a silly web indeed!"
        }
      },
      {
        text: "Anansi wanted to weave a grand Kente cloth with bright orange, red, and blue lines. Suddenly, a little chameleon named Chika hopped by, crying because her colors were fading.",
        illustrationEmoji: "🦎🎨🧵",
        highlightWords: [
          {
            word: "chameleon",
            definition: "A magical lizard friend who can change her skin to match any color!",
            emoji: "🦎",
            soundType: "bounce"
          }
        ],
        choicePrompt: "Chika is sad! How can Anansi help her find her vibrant colors again?",
        choices: [
          "Weave a cozy rainbow scarf for Chika",
          "Hide the colorful threads behind his back"
        ],
        choiceFeedback: {
          "Weave a cozy rainbow scarf for Chika": "Spectacular! Anansi weaves a warm, colorful scarf and Chika glows bright orange and green!",
          "Hide the colorful threads behind his back": "Oh no, keeping the colors all to himself makes Anansi's tummy feel sad. Let's weave instead!"
        }
      },
      {
        text: "Chika's skin sparkled in bright sunset yellow! She did a silly dance and hugged Anansi. Anansi's screen of eyes blinked with glowing red hearts of happiness.",
        illustrationEmoji: "🕷️💖🦎",
        highlightWords: [
          {
            word: "sparkled",
            definition: "Sparkling with little stars of light, looking extremely pretty!",
            emoji: "⭐",
            soundType: "sparkle"
          }
        ],
        choicePrompt: "What color should Chika turn next? Choose her magic color!",
        choices: [
          "Sunny Sunflower Gold!",
          "Savannah Sage Green!",
          "Royal Indigo Purple!"
        ],
        choiceFeedback: {
          "Sunny Sunflower Gold!": "Wow! Chika glows like the warm morning sun! Gorgeous!",
          "Savannah Sage Green!": "Chika blends in perfectly with the cool leaves! She says, 'Look, I am invisible!'",
          "Royal Indigo Purple!": "Stunning! Chika looks like an Ashanti princess! She dances with joy!"
        }
      },
      {
        text: "The Chief of the village saw Anansi's beautiful work and threw a magnificent festival. Anansi was awarded the honorary Golden Shuttle Badge of Creativity!",
        illustrationEmoji: "🎉🎖️🕷️👑",
        highlightWords: [
          {
            word: "magnificent",
            definition: "So grand, wonderful, and beautiful that it makes you say 'Wow!'",
            emoji: "👑",
            soundType: "fanfare"
          }
        ],
        choicePrompt: "Let's play the festival drums! Beat your imaginary djembe drum!",
        choices: [
          "Boom-ba-boom-clack!",
          "Squeak-squeak-squeak!",
          "Buzz-buzz-bzzzt!"
        ],
        choiceFeedback: {
          "Boom-ba-boom-clack!": "Fantastic drumming! The entire village dances to your sweet beat!",
          "Squeak-squeak-squeak!": "Squeak! Sounds like a little mouse drum! Anansi giggles and waves his eight legs!",
          "Buzz-buzz-bzzzt!": "Bzzzt! Sounds like a honeybee drum! Anansi's antenna tickles with laughter!"
        }
      }
    ]
  },
  {
    id: 'zola-cheetah',
    title: "Zola the Courteous Cheetah",
    author: "African Folklore Studio",
    coverEmoji: "🐆",
    setting: "The Endless Grasslands",
    theme: "Patience and Politeness",
    pages: [
      {
        text: "Zola was an extremely swift little cheetah cub who lived in the Serengeti. She could run faster than the wind, making a cute zoom sound!",
        illustrationEmoji: "🌾🐆💨",
        highlightWords: [
          {
            word: "swift",
            definition: "Moving super-duper fast, like a shooting star in the night sky!",
            emoji: "☄️",
            soundType: "bounce"
          },
          {
            word: "Serengeti",
            definition: "A huge, beautiful grassland in Africa where lions, giraffes, and cheetahs run free!",
            emoji: "🌍",
            soundType: "sparkle"
          }
        ],
        choicePrompt: "Zola wants to race! Get ready, get set... Go! What sound does she make as she zooms?",
        choices: [
          "Zoooooom-whoosh-zipp!",
          "Plop-plip-drop!",
          "Tick-tock-clack!"
        ],
        choiceFeedback: {
          "Zoooooom-whoosh-zipp!": "Incredible speed! Zola's spots are just a happy blur on the green grass!",
          "Plop-plip-drop!": "Plop? That sounds like raindrops! Zola giggles and stops to shake her ears!",
          "Tick-tock-clack!": "Clack! That sounds like an old clock! Zola says, 'I am a cheetah, not a clock!'"
        }
      },
      {
        text: "One afternoon, Zola saw a tiny baby tortoise named Kofi trying to cross a rocky path. Kofi looked scared of the big stampeding wildebeests ahead.",
        illustrationEmoji: "🐢🪨🐃🐃",
        highlightWords: [
          {
            word: "stampeding",
            definition: "When a big group of animals runs together in a thunderous rush!",
            emoji: "🐃",
            soundType: "bounce"
          }
        ],
        choicePrompt: "How can courteous Zola help the tiny tortoise reach the other side safely?",
        choices: [
          "Carry Kofi gently on her soft back and leap over the path",
          "Ask the wildebeests to politely wait with a loud cheerful chirp",
          "Run past without helping"
        ],
        choiceFeedback: {
          "Carry Kofi gently on her soft back and leap over the path": "Hooray! Kofi holds on tight to Zola's fluffy neck, enjoying the swift ride!",
          "Ask the wildebeests to politely wait with a loud cheerful chirp": "Chirp-chirp! The wildebeests stop in surprise, smile, and let Kofi crawl past safely!",
          "Run past without helping": "Oh no, leaving a friend behind makes Zola feel sad inside. Let's practice kindness!"
        }
      },
      {
        text: "Kofi Tortoise gave Zola a shiny green bead. 'Thank you for your patience, Zola!' he whispered. Zola's heart felt warm, and she sang a purring cheetah song that echoed across the rocks.",
        illustrationEmoji: "🐆🟢🐢🎶",
        highlightWords: [
          {
            word: "patience",
            definition: "Waiting calmly and nicely with a happy heart, even when things take a long time!",
            emoji: "⏳",
            soundType: "giggle"
          }
        ],
        choicePrompt: "What does Zola's happy purring song sound like?",
        choices: [
          "Purr-purr-chirp-purr!",
          "Roar-roar-screech!",
          "Oooo-woooo-aaaa!"
        ],
        choiceFeedback: {
          "Purr-purr-chirp-purr!": "Beautiful! Cheetahs chirp like birds when they are happy! You sound just like Zola!",
          "Roar-roar-screech!": "Whoa! That sounds like a giant lion! Zola jumps in surprise, then giggles!",
          "Oooo-woooo-aaaa!": "A whale song? In the dry grasslands? Kofi Tortoise giggles at your silly joke!"
        }
      },
      {
        text: "From that day on, Zola always remembered that being patient and polite is a true superpower. The Endless Grasslands became a friendlier place for all the animals.",
        illustrationEmoji: "🐆🤝🐢🌅",
        highlightWords: [
          {
            word: "friendlier",
            definition: "When everyone is extra kind, warm, and shares big smiles with one another!",
            emoji: "🤝",
            soundType: "fanfare"
          }
        ],
        choicePrompt: "You finished Zola's story! What sticker have you unlocked?",
        choices: [
          "The Savannah Kindness Badge!",
          "The Rainbow Weaver Medal!",
          "The Baobab Tree Star!"
        ],
        choiceFeedback: {
          "The Savannah Kindness Badge!": "Awesome! You are a champion of kindness! Check your Sticker Book!",
          "The Rainbow Weaver Medal!": "Anansi would love to give you this weaver medal! Keep up the good reading!",
          "The Baobab Tree Star!": "Kofi's favorite sticker! But hey, you did a great job waiting patiently too!"
        }
      }
    ]
  }
];

export const ALL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_page',
    title: "Savannah Tracker",
    description: "Turned your very first African storybook page!",
    emoji: "📖"
  },
  {
    id: 'first_story',
    title: "Griot Elder",
    description: "Completed reading a whole African folk tale!",
    emoji: "🦁"
  },
  {
    id: 'play_sound',
    title: "Djembe Master",
    description: "Clicked on a shiny vocabulary word and heard its magical sound!",
    emoji: "🥁"
  },
  {
    id: 'create_story',
    title: "Ubuntu Creator",
    description: "Propagated your own custom story using the AI Magic Wand!",
    emoji: "🌟"
  },
  {
    id: 'draw_picture',
    title: "Kente Weaver",
    description: "Painted your own colorful artwork on the drawing canvas!",
    emoji: "🎨"
  },
  {
    id: 'answer_quiz',
    title: "Clever Anansi",
    description: "Answered an interactive folk question correctly!",
    emoji: "💡"
  }
];
