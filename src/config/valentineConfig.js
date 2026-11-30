/**
 * Centralized customizable configuration for Vidushi's 7-stage romantic surprise.
 */
export const VALENTINE_CONFIG = {
  siteTitle: 'A Little Something for You',
  specialNumber: '12',
  luckyDate: '5 Nov',

  // Dual-phase YouTube background music:
  // 1) Intro -> Question phase: https://youtu.be/NiMkzSEooTE?si=MXtYkhiDXare2W_Y
  // 2) After clicking Yes -> Final phase: https://youtu.be/GLe1J4ZsVZA?si=DZBfyoQVU8m5YrIx
  music: {
    introVideoId: 'NiMkzSEooTE',
    introYoutubeUrl: 'https://youtu.be/NiMkzSEooTE?si=MXtYkhiDXare2W_Y',
    yesVideoId: 'GLe1J4ZsVZA',
    yesYoutubeUrl: 'https://youtu.be/GLe1J4ZsVZA?si=DZBfyoQVU8m5YrIx',
  },

  intro: {
    eyebrow: 'For Vidushi ✨',
    headline: 'Hey Vidushi, I made something special for you...',
    personalNote:
      'Jabse main tumse mila hoon, bas tumhare hi khayal aate hain. I know main kaafi bada hoon tumse Vidushi, but jab bhi tumhara message aata hai na, meri saari problems gayab si ho jaati hain. 🤍',
    promiseLine:
      'Pata nahi main perfect hoon tumhare liye ya nahi, par tumhari aankhon mein kabhi aansu nahi aane dunga — I promise. 🥺❤️',
    buttonLabel: 'Open Your Surprise ✨',
  },

  reveal: {
    luckyDateBadge: '✨ 5 Nov — My Luckiest Date ✨',
    heading: 'A Little Something for You ❤️',
    subtitle:
      'Mere liye abhi sabse lucky date 5 Nov ban gaya hai... Tum saath rehti ho toh time ka pata hi nahi chalta. Main toh messages mein bhi tumhe feel karta hoon. 💫',
    promiseSupport:
      'Tumhare saath jo bhi cheezein hui hain, main unhe badal toh nahi sakta... par agar aage kabhi bhi koi problem aaye, toh main hamesha tumhe waha par tumhare saath khada dikhunga. 🤍🛡️',
    ctaLabel: 'Open Your Love Note 💌',
  },

  loveNote: {
    eyebrow: 'Written for You ❤️',
    title: 'The Love Note 💌',
    envelopePrompt: 'Tap the wax seal to open',
    salutation: 'Dear Vidushi,',
    paragraphs: [
      "I don't really know why we met, or what life had planned for us. But I still remember 5th November, at 7:37 in the evening, when your message popped up on my screen. I never imagined that one simple message would slowly make you so special to me. 📩✨",
      "Honestly, I never thought I'd fall in love with someone older than me. But feelings don't always follow our plans, do they? Somehow, you became such a special part of my heart that even I don't know how to put it into words. 🤍💫",
      "I don't know what you think about me, or whether you see me the same way I see you. And I would never want to force you to feel anything. I just want you to know that you're genuinely special to me — more than words will ever be enough to explain. 🥺❤️",
      "Sometimes, I wonder how Arya can even stay upset with you when there's so much love and care in your heart. I don't know what others see, but I see someone who cares deeply for everyone, who always thinks about others, and who deserves to be cared for just as much. 🌸🫂",
      "I know I'm saying a lot of things, and maybe some of them might sound a little silly to you. Maybe you won't even know what to say after reading all of this. But these are the things I've truly been feeling, and I wanted to tell you at least once. 💭✨",
      "I won't stop caring about you. Honestly, doing all these things — expressing my feelings, trying to make you smile, and making you feel special — isn't easy for me. I've never done any of this for anyone the way I'm doing it for you. Even I don't fully understand why I do so much for you; I just know that when it comes to you, somehow, I want to. 🌷❤️",
      "I know I'm not physically close to you, and I can't always be right there beside you when you need someone. But I never want distance to become a reason for you to feel any less special. I want to remind you, in little ways, that someone out here genuinely cares about you. 🌙✨",
      "You spend so much time caring for everyone else. I don't know whether the people around you truly notice how much you do for them. But I notice it — and I wish someone would take care of you too, the exact same way you take care of others. 🤍🫶",
      "I don't know every way to make you happy, and I don't have all the answers. But if there's one thing I genuinely wish for, it's that someday, somehow, I become one of the reasons behind your smile. 😊💫",
      "And maybe that's all I really wanted to say.",
    ],
    highlightLine: 'You are special to me. More than I know how to explain. ❤️',
    closing: 'Always cheering for you,',
    signature: 'Your Developer ❤️',
    continueLabel: 'Explore Our Little Universe ✨',
  },

  starsGame: {
    title: 'A Little Secret in the Sky',
    instructions:
      'Somewhere in this little universe, 3 stars are hiding. Can you find them, Vidushi?',
    foundMessages: [
      '1st star found — tumhari har wish poori ho ✨',
      '2nd star found — for every cute smile of yours 💫',
      'All stars aligned — ab ek special sawaal hai ❤️',
    ],
  },

  valentineQuestion: {
    eyebrow: 'Dil se ek sawaal... 💓',
    question: 'Kya tum meri banogi? ❤️',
    subQuestion: 'Will you be mine, Vidushi? 💫',
    teaseWaitMessage:
      'Kya Yes ka button dhundh rahi ho? 😜 Okay wait, abhi send karta hoon... ✨',
    yesArrivedNote: 'Lo, aa gaya tumhara Yes button! 🥰',
    yesPrimary: 'Yes, bilkul! ❤️',
    yesSecondary: 'Of course! 💖',
    noLabel: 'No 🙈',
    sadReactions: [
      { emoji: '😢', text: 'Arey aise No mat bolo na...' },
      { emoji: '🥺', text: 'Dil toot jayega mera, please?' },
      { emoji: '😭', text: 'Error 404: No button kaam nahi karega!' },
      { emoji: '🥹', text: 'Bas ek baar Yes pe click kar do Vidushi...' },
      { emoji: '💔', text: 'Yeh button bhaag raha hai kyunki answer Yes hai!' },
    ],
    celebrationMessages: {
      primary:
        'Yayyy!! Thank you Vidushi! ❤️ Ab chalo ek choti si developer story dekhte hain... ✨',
      secondary:
        'Best answer ever!! 💖 Ab suno ek pyaari si kahani sirf tumhare liye... ✨',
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
      text: 'So Vidushi, will you make me your password for the rest of your life? 🔐❤️',
      highlight: 'your password',
      tag: 'auth.forever',
      yesPrimary: 'Yes ❤️',
      yesSecondary: 'Yes, of course! 🥰',
    },
  },

  finalScreen: {
    line1: 'I think my heart has finally found its favorite password. ❤️',
    line2: 'I love you, Vidushi ❤️',
    subtext:
      'Since 5 Nov — har din thoda aur khaas lagta hai tumhare saath. Keep studying, keep shining, main hamesha tumhara hoon. ✨',
    replayLabel: 'Replay Experience',
  },
};
