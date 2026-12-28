/* ♡ EVERYTHING YOU'LL WANT TO UPDATE LIVES IN THIS FILE ♡
   Change words between the "quotes", save, and the site updates.
   You never need to touch the layout or the styling.
   Empty text ("") and empty lists ([]) stay hidden, so visitors never see a gap.

   Icons you can use: home about quest cards heart paper mail dance cookie cupcake dog cat
   puzzle music pan robot wave paw star bike search drop laptop cap bone boba coffee mango
   cheesecake smore redvelvet cake bowl egg dumpling wonton gamepad sprout isle ghost siren
   hat flame panda water brush butterfly bush envelope badge bow */
window.ACE = {
  email: "acelynnq036@gmail.com",
  status: "Open to 2027 roles",

  /* ---------- HOME ---------- */


  /* ---------- BACK OF THE CARD ---------- */
  cardBack: [
    { icon: "cap",    label: "Studying",    text: "B.S. Data Science, minor in Business Analytics" },
    { icon: "laptop", label: "Languages",   text: "Python, SQL, JavaScript, R" },
    { icon: "search", label: "Specialties", text: "Product analytics, statistics, data visualization" },
    { icon: "wave",   label: "Research",    text: "Turning gestures into sound" },
    { icon: "dance",  label: "Off the clock", text: "Dancer since age three, home baker" },
  ],

  /* ---------- ABOUT ME ---------- */
  profile: [
    { label: "Education",  text: "University of California, San Diego" },
    { label: "Degree",     text: "B.S. Data Science" },
    { label: "Minor",      text: "Business Analytics" },
    { label: "Expected graduation", text: "June 2027" },
    { label: "Professional interests", text: "Data science, product analytics, applied machine learning, business intelligence" },
    { label: "Technical skills", text: "SQL, Python, R, PostgreSQL, scikit-learn, Tableau, D3.js" },
    { label: "Location",   text: "San Diego and the San Francisco Bay Area" },
    { label: "Availability", text: "Open to 2027 full-time and internship opportunities" },
  ],

  /* PHOTOS: put the picture in assets/img, then add a line here. That's all!
     The first one goes on the About page.
     Remove location data from phone photos first. */
  photos: [
    { src: "assets/img/ace-bench.jpg", caption: "Me and a LOT of flowers", alt: "Acelynn on a wooden bench in front of long rows of pink ranunculus flowers" },
  ],

  /* ---------- BAKED BY ACE ----------
     To add a photo: put it in assets/img/baking, then copy the example line into photos.
     caption  what it is, written on the Polaroid
     badge    optional. A small sticker on the photo, like "signature"
     alt      a short description for people who can't see the photo
     focus    optional. Very tall or wide photos are trimmed slightly. This says which part to keep,
              like "50% 30%" (left-right, top-bottom). The enlarged photo always shows everything.
     The first photo is the one people see first. The Polaroid takes the shape of each photo by itself.
     Example:  { src: "assets/img/baking/smores.webp", caption: "s’mores cookies", alt: "S’mores cookies on a cooling rack" },
     Remove location data from phone photos first. */
  baking: {
    intro: "I’ve always loved baking and experimenting with new recipes, so I started a little home bakery of my own! Some of my favorites to make are s’mores cookies, brown butter chocolate chip cookies, and cheesecakes.",
    learning: "I’m also learning cake decorating at my part-time job at 85°C Bakery Cafe.",
    email: "aceslilloaf@gmail.com",
    subject: "Baking Inquiry",
    photos: [
      { src: "assets/img/baking/chocolate-chip-cookies.webp", caption: "brown butter chocolate chip cookies", alt: "Brown butter chocolate chip cookies in an open white bakery box", focus: "50% 100%" },
      { src: "assets/img/baking/apple-pie.webp", caption: "classic lattice apple pie", alt: "A whole apple pie with a golden lattice crust", focus: "50% 60%" },
      { src: "assets/img/baking/smores-cookies.webp", caption: "s’mores cookies", badge: "signature", alt: "Six s’mores cookies with melted marshmallow and chocolate chips on a cooling rack" },
      { src: "assets/img/baking/cheesecake-bars.webp", caption: "churro cheesecake bars", alt: "Churro cheesecake bars with a cinnamon-colored topping, one held up to show its layers", focus: "50% 45%" },
      { src: "assets/img/baking/sprinkle-cookies.webp", caption: "birthday cake cookies", alt: "Six birthday cake cookies with white chocolate chips and colorful sprinkles on a cooling rack" },
      { src: "assets/img/baking/crumble.webp", caption: "peach crumble", alt: "A square pan of golden peach crumble with glossy filling bubbling up at the edges", focus: "50% 55%" },
      { src: "assets/img/baking/loaf.webp", caption: "banana bread", alt: "A golden loaf of banana bread with a cracked top, still in its pan" },
    ],
  },

  /* ---------- INTERESTS ---------- */
  listening: ["joon", "bixby", "starfall"],
  artists: ["TXT", "KATSEYE", "LE SSERAFIM", "Ariana Grande", "joon", "bixby", "starfall"],
  watching: [
    { icon: "home",  name: "Modern Family" },
    { icon: "flame", name: "Hell’s Kitchen" },
    { icon: "hat",   name: "MasterChef" },
    { icon: "siren", name: "9-1-1" },
    { icon: "ghost", name: "Pretty much any horror show" },
  ],
  playing: [
    { icon: "isle",   name: "Loftia" },
    { icon: "sprout", name: "Stardew Valley" },
  ],
  // Little drawings shown in the bakery until there are photos
  bakery: [
    { icon: "cheesecake", name: "Cheesecake", note: "All-time favorite" },
    { icon: "smore",      name: "S’mores cookies", note: "Still experimenting" },
    { icon: "redvelvet",  name: "Red velvet cookies", note: "Still experimenting" },
  ],
  foodTitle: "Honestly, any Chinese food",
  foods: [
    { icon: "egg",      name: "Chinese steamed egg" },
    { icon: "bowl",     name: "Tomato and egg noodle soup" },
    { icon: "dumpling", name: "Dumplings" },
    { icon: "wonton",   name: "Wontons" },
  ],
  drinks: [
    { icon: "boba",   name: "Boba" },
    { icon: "coffee", name: "Iced coffee" },
    { icon: "mango",  name: "Mochi mango drinks from 3CAT and BenGong’s Tea" },
  ],

  now: [
    { label: "Currently learning",   icon: "cake",  text: "How to decorate cakes at 85°C Bakery Cafe" },
    { label: "Currently obsessed with", icon: "cheesecake", text: "Baking cheesecakes and testing new cookies" },
    { label: "Currently working on", icon: "wave",  text: "Sound Lab, which turns movement into sound" },
  ],

  interests: [
    { icon: "star",   color: "sky",   name: "K-pop covers",     back: "Learning choreography for dance covers, one eight-count at a time." },
    { icon: "pan",    color: "cream", name: "Cooking",          back: "Usually learning a new recipe, or changing one just to see what happens." },
    { icon: "dog",    color: "pink",  name: "Dogs (and cats!)", back: "Walking dogs and pet-sitting. Golden retrievers are the favorite." },
    { icon: "robot",  color: "sky",   name: "New tools",        back: "Trying new technology, especially when it mixes data, AI and real decisions." },
  ],

  /* ---------- TOFFEE ----------
     Everything he says and knows. His code is in toffee.js, and his drawings are in pup.js.
     Answers use only facts from the resume and case studies, so update them together. */
  toffee: {
    name: "Toffee",
    hi: "hi, i’m toffee! i can show you around ♡",
    tip: "Need a guide?",
    hello: "Hi! I’m Toffee. What would you like to do?",
    guide: {
      resume: "Found it! Her resume is right here.",
      experience: "Here’s where she’s worked.",
      projects: "Come see what Ace has built!",
      skills: "Her technical skills are on this page.",
      contact: "I’ll help you deliver your message!",
      bakery: "The bakery is this way!",
      arrived: "Fresh from Ace’s kitchen ♡",
    },
    links: { github: "https://github.com/aceyq", linkedin: "https://www.linkedin.com/in/acelynn-qiao" },

    /* Get to know Ace. In links, use a page name ("projects") or a full web address. */
    ask: [
      { id: "intro", icon: "paper", q: "The 30-second introduction", a: "Acelynn (Ace) is a data science senior at UC San Diego, with a minor in business analytics, graduating in June 2027. She’s had three internships: product analytics at Juice Reel, backend development at Voderrn, and media analytics at KRON4 News. Her two main projects are Repeat Signal, an interactive investigation of 453 published case reviews, and Sound Lab, a capstone that turns movement into sound.", links: [["About Ace", "about"], ["Resume", "resume"]] },
      { id: "built", icon: "laptop", q: "What has Ace built?", a: "Two live projects. Repeat Signal lets readers sort, draw and check the evidence in 453 published reviews. Sound Lab is five browser apps that measure a sound, rebuild it, and let your movement control it. She also audited an AI-written forecasting model for data leakage.", links: [["Repeat Signal", "repeat-signal"], ["Sound Lab", "sound-lab"], ["Bike-share audit", "bike-share"]] },
      { id: "background", icon: "quest", q: "What’s her background?", a: "Three internships. At Juice Reel, she linked SQL cohorts to session events to study onboarding and 7-day retention, and the team adopted some of her recommendations. At Voderrn, she made shipping quotes run concurrently and loaded search terms from PostgreSQL into Redis. At KRON4 News, her audience recommendations contributed to a 63% increase in engagement.", links: [["Full experience", "experience"]] },
      { id: "skills", icon: "search", q: "What are her technical skills?", a: "SQL and Python first, with pandas, NumPy, scikit-learn and R. She works with PostgreSQL, Redis, FastAPI, Tableau and D3.js, and with statistics such as A/B testing, hypothesis testing, regression and retention analysis. She also directs AI coding tools and checks their work.", links: [["Skills, and where she’s used them", "experience#skills"]] },
      { id: "now", icon: "wave", q: "What is she working on now?", a: "Sound Lab, her senior capstone with faculty mentor Victor Minces. The five apps work today. The next stage is training a model that learns which gesture should make which sound.", links: [["Sound Lab", "sound-lab"]] },
      { id: "seeking", icon: "star", q: "What is she looking for?", a: "A 2027 role in data science, product analytics, business intelligence or applied machine learning. She’s open to full-time and internship roles, and based in San Diego and the San Francisco Bay Area.", links: [["Get in touch", "contact"], ["Resume", "resume"]] },
    ],
    recommend: [
      { icon: "search", q: "Data science and statistics", a: "Repeat Signal. It uses 95% intervals, tests the main finding against an obvious objection, and scores software on 182 reviews it had never seen.", links: [["Read Repeat Signal", "repeat-signal"]] },
      { icon: "quest", q: "Product analytics", a: "Her Juice Reel internship. She studied which early actions are associated with new users coming back, and found and rebuilt a field that was wrong for most users.", links: [["See the internship", "experience"]] },
      { icon: "laptop", q: "Data engineering", a: "Repeat Signal’s pipeline turns 25,931 PDF pages into answers that each need a quote and a page number. At Voderrn, she loaded search terms from PostgreSQL into Redis.", links: [["Read Repeat Signal", "repeat-signal"], ["See Voderrn", "experience"]] },
      { icon: "robot", q: "Machine learning", a: "The bike-share audit. She compared forecasting models with simple baselines, then had five faults planted in the pipeline to see what its tests would miss.", links: [["Read the audit", "bike-share"]] },
      { icon: "gamepad", q: "Interactive applications", a: "Repeat Signal again, for a different reason: readers rearrange the data and draw their own guess before they see the answer.", links: [["Read Repeat Signal", "repeat-signal"], ["Open the live site", "https://repeat-signal.vercel.app/"]] },
      { icon: "music", q: "Creative technology", a: "Sound Lab. Your arms, face or phone become an instrument. The case study has a small version you can play.", links: [["Read Sound Lab", "sound-lab"]] },
    ],

    /* Small things he says while playing */
    says: ["Woof!", "More pets please", "Is that a cookie?", "Hi hi hi!", "You’re my favorite visitor"],
    treats: ["Crunch crunch!", "Best biscuit ever", "Another one? No? Okay."],
    fetch: ["Got it! Again?", "I brought it back!", "Did you see that catch?"],
    lines: { belly: "Belly rubs!", flower: "For me? It smells like spring!", shake: "Nice to meet you!", five: "High five!", water: "Ahh, that’s better.", brush: "So fluffy now…", bath: "Bubbles!", dry: "Brrrr! All clean!", nap: "Just five minutes…", wake: "Mmm… good morning!", toy: "Squeak! Squeak!", butterfly: "It landed on my nose!", hide: "Count to three!", seek: "Which bush am I in?", nope: "Not that one!", found: "You found me!", gaveup: "I was here the whole time!", panda: "Oh! This is my friend. She’s shy.", digging: "Something’s down here…" },
    treasure: [["bone", "A bone! I knew I left it somewhere."], ["ball", "My ball from last week!"], ["star", "A fallen star! Finders keepers."], ["cookie", "A cookie! It’s very old. Still good."], ["paper", "A map! It just says “Projects.”"]],
    tricks: {
      sit:  { name: "Sit",       ask: "Teach him to sit",       tries: ["Like… this?", "Oh! SIT sit."],               yes: "I did it!" },
      spin: { name: "Spin",      ask: "Teach him to spin",      tries: ["Which way is around?", "Halfway counts?"],   yes: "Wheee!" },
      roll: { name: "Roll over", ask: "Teach him to roll over", tries: ["I got stuck", "Almost… almost…"],            yes: "The whole way over!" },
    },
    thinking: "Sniff sniff… hmm…",
    // {dessert} becomes the caption of today’s photo.
    picks: ["My favorite today: {dessert}!", "Five paws out of five for the {dessert}!", "Fresh from Ace’s kitchen: {dessert} ♡", "I supervised the {dessert}!", "Today I’m dreaming about {dessert}…", "Today’s pick: {dessert}. For humans only, unfortunately…"],
    // number of pets: what he says when he gets there
    milestones: { 7: "Best tail wag of the day!", 50: "Zoomies!!!", 100: "100 pets! I’m royalty now" },

    /* Friendship. The first time someone tries something is worth 10 points, and repeats are worth
       very little, so exploring matters more than clicking. "at" is the points needed. */
    levels: [
      { name: "New friend",        at: 0,   gets: "Games, treats and help finding things" },
      { name: "Good friend",       at: 30,  gets: "New tricks, a bow, glasses and a strawberry hat", say: "We’re good friends now! I know some new tricks." },
      { name: "Best friend",       at: 70,  gets: "More games, and true stories about Ace", say: "Best friends! I can tell you a few things about Ace." },
      { name: "Ace’s assistant",   at: 110, gets: "A guided tour of her strongest work", say: "I’m ready to give you the special tour!" },
      { name: "Honorary teammate", at: 150, gets: "Something special in a golden envelope", say: "i have something special for you! ♡" },
    ],
    wardrobe: [
      { id: "bandana", name: "Pink bandana", level: 1 }, { id: "bow", name: "Baby blue bow", level: 2 }, { id: "strawberry", name: "Strawberry hat", level: 2 }, { id: "glasses", name: "Round glasses", level: 2 },
      { id: "flowers", name: "Flower crown", level: 3 }, { id: "phones", name: "Headphones", level: 3 }, { id: "chef", name: "Chef’s hat", level: 3 }, { id: "backpack", name: "Tiny backpack", level: 3 },
      { id: "tie", name: "Business tie", level: 4 }, { id: "nightcap", name: "Sleeping cap", level: 4 }, { id: "suit", name: "Red panda costume", level: 4 },
      { id: "gradcap", name: "Graduation cap", level: 5 }, { id: "collar", name: "Golden friendship collar", level: 5 },
      { id: "crown", name: "Royal crown", pets: 100 },
    ],
    facts: [
      { t: "Sound Lab’s pitch detector heard a 248 Hz test tone and measured it to within 0.1 Hz.", link: ["Sound Lab", "sound-lab"] },
      { t: "Building a checker for AI-written claims turned up 4,794 missing-person reports filed as kidnappings. The fix went into the code and the live database.", link: ["Repeat Signal", "repeat-signal"] },
      { t: "She had five faults planted in an AI-written pipeline to test its safeguards. One slipped through, so now there’s a test for it.", link: ["Bike-share audit", "bike-share"] },
      { t: "She’s danced since she was three. That’s where her capstone question came from: how can a movement become a sound?", link: ["Sound Lab", "sound-lab"] },
      { t: "One of her UC San Diego projects earned a Top 8% recognition in Ethical Data Visualization and Persuasive Analytics.", link: ["Experience", "experience"] },
      { t: "At Voderrn, she changed shipping quotes so several pickup locations are asked at the same time, not one after another.", link: ["Experience", "experience"] },
    ],
    /* Each stop is something on the home page he can stand beside */
    tour: [
      { at: ".quickfacts", t: "Start here", a: "Ace is finishing a data science degree with a business analytics minor. That mix is the theme of this tour: she does the technical work, then explains what it means for a decision." },
      { at: ".brief li:first-child", t: "Product analytics at Juice Reel", a: "She found that a field for session order was wrong for most users and rebuilt it from timestamps. An analysis is only as good as the data under it. The team adopted some of her recommendations.", link: ["See all her experience", "experience"] },
      { at: ".duo article:nth-child(1)", t: "Repeat Signal", a: "She finished a full study, went back to the question it couldn’t answer, and changed direction. She also rejected 4 of 12 AI-drafted claims in review. The new version is careful to show what its evidence can’t prove.", link: ["Read the case study", "repeat-signal"] },
      { at: ".duo article:nth-child(2)", t: "Sound Lab", a: "Five working apps, and 228 automated tests that must pass before each release. She sets the requirements, tests by hand, and says openly which parts AI wrote.", link: ["Read the case study", "sound-lab"] },
      { at: ".hello .acts", t: "That’s the tour!", a: "Ace is looking for a 2027 role in data, product analytics or applied machine learning. Thank you for walking with me.", link: ["Get in touch", "contact"] },
    ],
  },

  /* ---------- THE LAST FRIENDSHIP REWARD ---------- */
  keepsake: {
    title: "Ace & Toffee ♡", edition: "Special Friendship Edition", number: "028/027",
    message: "thanks for spending a little time in my corner of the internet! toffee and i are happy you stopped by ♡",
    facts: [
      ["Education", "UC San Diego, class of 2027. B.S. Data Science, minor in Business Analytics"],
      ["Experience", "Three industry internships: Juice Reel, Voderrn, KRON4 News"],
      ["Featured work", "Repeat Signal and Sound Lab"],
      ["Strengths", "SQL, Python, statistics, product analytics, data visualization, PostgreSQL"],
      ["Interested in", "Data science, product analytics, business intelligence, applied machine learning"],
    ],
    paw: "personally recommended by toffee ♡",
  },

  spotify: "https://open.spotify.com/embed/playlist/37i9dQZF1Epl53S6bTuW2t?utm_source=generator&si=bd715634669a4ee6&theme=0",
  spotifyLink: "https://open.spotify.com/playlist/37i9dQZF1Epl53S6bTuW2t",
};
