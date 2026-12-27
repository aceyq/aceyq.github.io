/* ♡ EVERYTHING YOU'LL WANT TO UPDATE LIVES IN THIS FILE ♡
   Change words between the "quotes", save, and the site updates.
   You never need to touch the layout or the styling.
   Empty text ("") and empty lists ([]) stay hidden, so visitors never see a gap.

   Icons you can use: home about quest cards heart paper mail dance cookie cupcake dog cat
   puzzle music pan robot wave paw star bike search drop laptop cap bone boba coffee mango
   cheesecake smore redvelvet cake bowl egg dumpling wonton gamepad sprout isle ghost siren
   hat flame panda */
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

  /* ---------- TOFFEE ---------- */
  toffee: {
    name: "Toffee",
    hello: "Hi! I’m Toffee. Need help finding something?",
    tour: "I know the way! Where to?",
    play: "Yes! What are we playing?",
    guide: {
      resume: "Found it! ♡",
      projects: "Come see what Ace has been building!",
      contact: "I’ll deliver your message!",
      bakery: "The bakery is this way!",
      arrived: "Fresh from Ace’s kitchen ♡",
    },
    says: ["Woof!", "More pets please", "Is that a cookie?", "Hi hi hi!", "You’re my favorite visitor"],
    belly: "Belly rubs!",
    flower: "I picked this for you",
    blossom: "Caught one!",
    treats: ["Crunch crunch!", "Best biscuit ever", "Another one? No? Okay."],
    fetch: ["Got it! Again?", "I brought it back!", "Did you see that catch?"],
    panda: "Oh! This is my friend. She’s shy.",
    thinking: "Sniff sniff… hmm…",
    // {dessert} becomes the caption of today’s photo.
    picks: ["My favorite today: {dessert}!", "Five paws out of five for the {dessert}!", "Fresh from Ace’s kitchen: {dessert} ♡", "I supervised the {dessert}!", "Today I’m dreaming about {dessert}…", "Today’s pick: {dessert}. For humans only, unfortunately…"],
    // number of pets: what he says when he gets there
    milestones: { 7: "Best friend unlocked!", 25: "A flower crown? For me?!", 50: "Zoomies!!!", 100: "100 pets! I’m royalty now" },
  },

  spotify: "https://open.spotify.com/embed/playlist/37i9dQZF1Epl53S6bTuW2t?utm_source=generator&si=bd715634669a4ee6&theme=0",
  spotifyLink: "https://open.spotify.com/playlist/37i9dQZF1Epl53S6bTuW2t",
};
