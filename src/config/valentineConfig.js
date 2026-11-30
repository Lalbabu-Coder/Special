/**
 * Centralized customizable configuration for the entire 7-stage romantic experience.
 * Personalize names, love letter text, music video ID, or the special number "12" here.
 */
export const VALENTINE_CONFIG = {
  siteTitle: 'A Little Something for You',
  specialNumber: '12',

  // YouTube background song: https://youtu.be/GLe1J4ZsVZA?si=DZBfyoQVU8m5YrIx
  music: {
    youtubeVideoId: 'GLe1J4ZsVZA',
    youtubeUrl: 'https://youtu.be/GLe1J4ZsVZA?si=DZBfyoQVU8m5YrIx',
  },

  intro: {
    eyebrow: 'For someone special',
    headline: 'Hey, I made something special for you...',
    buttonLabel: 'Open Your Surprise ✨',
  },

  reveal: {
    heading: 'A Little Something for You ❤️',
    subtitle:
      'Between all your study notes, busy days, and quiet late nights, I built a small corner of the internet just to make you smile.',
    ctaLabel: 'Open Your Love Note',
  },

  loveNote: {
    title: 'The Love Note 💌',
    envelopePrompt: 'Tap the wax seal to open',
    salutation: 'Hey smarty,',
    // Easily customizable placeholder letter written for someone who is studying
    paragraphs: [
      'I know how hard you have been studying lately—pages open, coffee nearby, chasing your dreams one chapter at a time. Watching how dedicated you are makes me admire you even more every single day.',
      'While you are busy learning everything in your books, I wanted to remind you of one thing you never have to revise: how much you mean to me.',
      'Even on your most tiring days, please remember you always have someone quietly cheering for you, proud of you, and hopelessly fond of your smile.',
    ],
    closing: 'Always in your corner,',
    signature: 'Your favorite developer ❤️',
    continueLabel: 'Explore Our Little Universe ✨',
  },

  starsGame: {
    title: 'A Little Secret in the Sky',
    instructions:
      'Somewhere in this little universe, 3 stars are hiding. Can you find them?',
    foundMessages: [
      'First star found — a quiet wish for your dreams ✨',
      'Second star found — for every late-night smile 💫',
      'All stars aligned — unlocking your next surprise ❤️',
    ],
  },

  valentineQuestion: {
    eyebrow: 'Before the real confession...',
    question: 'Will you be my Valentine? ❤️',
    yesPrimary: 'Yes, absolutely! ❤️',
    yesSecondary: 'Of course! 💖',
    celebrationMessages: {
      primary: 'Best answer ever! Hold on, I wrote a little story just for you... ❤️',
      secondary: 'You just made my whole heart light up! Come see what comes next... 💖',
    },
  },

  developerLove: {
    sceneTitle: "A Developer's Love ❤️",
    messages: [
      {
        id: 1,
        text: "I promise, for my entire life, I'll store only beautiful memories in your heart's disk...",
        highlight: "heart's disk",
        tag: 'memory.save()',
        durationMs: 4300,
      },
      {
        id: 2,
        text: "512 GB of love, and I promise I'll never let it hang. ❤️",
        highlight: '512 GB of love',
        tag: 'uptime: 100%',
        durationMs: 3900,
      },
      {
        id: 3,
        text: 'Duniya toh tumse pyaar bahut karegi...',
        highlight: 'pyaar bahut karegi',
        tag: 'forever.true',
        durationMs: 3500,
      },
      {
        id: 4,
        text: 'But I want to love you with a Bluetooth connection — always connected, even without wires. 🫶',
        highlight: 'Bluetooth connection',
        tag: 'paired: always',
        durationMs: 4600,
      },
      {
        id: 5,
        text: 'And whenever any problem enters your life...',
        highlight: 'problem enters your life',
        tag: 'shield.watch()',
        durationMs: 3600,
      },
      {
        id: 6,
        text: "It'll have to pass through my Antivirus first. 🛡️❤️",
        highlight: 'Antivirus',
        tag: 'protected: you',
        durationMs: 4000,
      },
    ],
    finalQuestion: {
      text: 'So, will you make me your password for the rest of your life? 🔐❤️',
      highlight: 'your password',
      tag: 'auth.forever',
      yesPrimary: 'Yes ❤️',
      yesSecondary: 'Yes, of course! 🥰',
    },
  },

  finalScreen: {
    line1: 'I think my heart has finally found its favorite password. ❤️',
    line2: 'I love you ❤️',
    subtext:
      'Keep studying, keep shining, and never forget that my heart is always yours.',
    replayLabel: 'Replay Experience',
  },
};
