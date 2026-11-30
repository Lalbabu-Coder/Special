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
    title: 'The Love Note 💌',
    envelopePrompt: 'Tap the wax seal to open',
    salutation: 'Dear Vidushi,',
    paragraphs: [
      '5 Nov ke baad se har din thoda aur khoobsurat lagne laga hai. Tumse baat karte-karte kab waqt nikal jaata hai, sach mein pata hi nahi chalta. 🌙✨',
      'I know tum abhi apni studies mein kaafi busy rehti ho — notes, books, aur itni saari mehnat. Bas itna yaad rakhna ki chahe kitna bhi stress ho, ek call ya message door main hamesha tumhare liye khada hoon. 📚🤍',
      'Tumhari ek smile mera poora din bana deti hai. Main bas chahta hoon ki tum hamesha khush raho, bina kisi tension ke aage badho, aur main hamesha tumhari wajah banu muskurane ki. 😊❤️',
    ],
    closing: 'Hamesha tumhara,',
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
