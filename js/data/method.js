// Content for the Approach page and the "Same method" teaser on the Work page.
// Every example here comes from a case study on this site. Don't add claims that aren't backed by one.

const method = [
  {
    name: 'Ask',
    short: "What it's for, who it's for, what can't change.",
    long: "Before I open Figma or an editor, I want three things: what this has to do for the business, who's going to use it, and the limits (budget, deadline, what they already run). Sometimes the brief comes down to one line. For the booth app it was: pull people in, collect emails, and cost almost nothing to run.",
    outputs: [
      'KRONCH: sat with the founders over flavours, audience and the brands they admired',
      'Skin Analyser: near-zero running cost was the real brief',
      'AI Chatbot: every client wanted something different',
    ],
  },
  {
    name: 'Get the core working',
    short: 'The one job it has to do, working, before anything else.',
    long: "I build the ugliest version of the main job first. Photo in, report out. Spreadsheet row in, Shopify product out. If that doesn't work, nothing else matters, so nothing else gets built yet.",
    outputs: [
      'Skin Analyser: photo in, AI report out',
      'Catalogue Pipeline: first products pushed into Shopify',
      'AI Camera: a model trained on their own parts',
    ],
  },
  {
    name: 'Make it work for a stranger',
    short: 'Design for someone seeing it for the first time.',
    long: "Once it works, I make it work for people who didn't build it: someone walking past a booth, a mechanic holding a part, a shopper ordering from their phone. Most of my design time goes here.",
    outputs: [
      'Live checks for distance, angle and light before the photo',
      'Idle screen and auto-reset for the next person',
      'Orders sent as a pre-filled WhatsApp message',
    ],
  },
  {
    name: 'Ship it, then keep improving it',
    short: 'Launch is when real users show up. I stay close and tune it.',
    long: "Real users find things testing never does. Gemini got overloaded on the Saturday of the show, so I switched to a backup model mid-show. Reports bounced to Hotmail addresses. Switching databases cost Bazariya its Diwali launch. I sort it out, then note what I'd do differently next time.",
    outputs: [
      'Switched to the backup AI model mid-show',
      'Resent every failed report afterwards',
      "Each case study ends with what I'd change",
    ],
  },
  {
    name: 'Make it run without me',
    short: 'Build it once, so it keeps working after I leave.',
    long: 'The last stretch is making the thing easy to look after. That means one rule instead of fourteen designs, features you can switch on per client, and a sync that only touches what changed.',
    outputs: [
      '14 flavours, one wrapper rule',
      'One chatbot, features switched on per client',
      'Nightly sync cut from 3 h 45 min to 1–5 min',
    ],
  },
];

const principles = [
  { n: 'i.', title: 'Working first, pretty second', text: "If the core doesn't work, a nice screen won't save it." },
  { n: 'ii.', title: "Cheap where it doesn't show", text: "Free tools got the booth app live in five days. I'll take that trade, and I'll tell you what it costs later." },
  { n: 'iii.', title: 'Every decision has a trade-off', text: 'My case studies list what each call cost, not just the win.' },
  { n: 'iv.', title: 'No made-up numbers', text: "If I don't have a result, I don't invent one. Some projects here have no numbers on purpose." },
];

// Only tools that actually appear in the case studies.
const toolkit = [
  'Figma', 'Adobe Creative Suite', 'Cursor', 'HTML · CSS · JS', 'Python', 'OpenAI API', 'Gemini',
  'Hugging Face', 'MediaPipe', 'Cloudflare Workers', 'Supabase', 'MySQL', 'Shopify API', 'GraphQL', 'GitHub',
];

const practice = [
  'research', 'product decisions', 'UX & UI', 'prototypes', 'front-end',
  'APIs & data', 'AI integration', 'launches', 'live fixes',
];
