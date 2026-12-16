/**
 * All case studies live here. One object = one project.
 *
 * Every section is optional. Leave a field out (or set it to null / []) and
 * the case-study page simply skips that section, and the contents list and
 * numbering adjust. That's how short studies (Catalogue Pipeline) and long ones
 * (AI Skin Analyser) share one template.
 *
 * status: 'ready' - copy checked against facts.
 *         'draft' - first pass from project notes; check every line.
 *         (Drafts show a small "Draft copy" tag when opened locally only.)
 *
 * Image object: { src, w, h, alt, caption?, label?, mobile?: {src, w, h} | [{src, w, h}, ...], layout? }
 *   mobile as an array → those images stack vertically under 760px instead of the main image
 *   layout: 'full' | 'half' | 'side' | 'scroll' | 'carousel' | 'center' | 'icon'  (default 'half'; legacy span:'full' → 'full')
 *   label → slide name under a carousel screen (e.g. "Live scan")
 *   mobile → <picture> art direction under 760px
 *   layout:'icon' → gallery only: light tile, max 50% column width, centred
 * cover / thumb / thumbHover use the same shape (thumb may still be a string path).
 * Consecutive layout:'carousel' figures render as one horizontal screen carousel.
 * Optional processSlideHeight: number | { desktop, mobile } (e.g. { desktop: 520, mobile: '80vw' }).
 * Optional flavours: { title, intro?, items: [{ name, src, w, h, main, ink, alt? }] } - full-bleed flavour stage after Approach.
 * Optional features: { title, intro?, groups: [{ name, items: [string] }] } - after Approach / Flavours, before process.
 * Sections may include figures: [...]. Optional gallery: [...] at the end.
 * Honesty rules: no invented numbers, no client names unless permitted,
 * label personal work as personal, give every metric a source.
 */

const img = (slug, file) => `images/projects/${slug}/${file}`;

const categories = ['All', 'AI & Product', 'Brand & Packaging', 'Web & Commerce', 'Data & Automation'];

const projects = [
  // ─────────────────────────────────────────────────────────────── 01
  {
    slug: 'ai-skin-analyser',
    status: 'ready',
    title: 'AI Skin Analyser',
    sub: 'Trade-show skin scanner',
    category: 'AI & Product',
    kind: 'Product · AI',
    role: 'UX & development',
    year: '2026',
    tags: ['AI', 'Kiosk', 'Front-end', 'Lead capture'],
    cover: {
      src: img('ai-skin-analyser', 'skin-audit-details-a.webp'),
      w: 2400,
      h: 1350,
      alt: 'AI Skin Analyser screens: scan, skin report and product picks',
      mobile: {
        src: img('ai-skin-analyser', 'skin-audit-hero-c.webp'),
        w: 1600,
        h: 1600,
      },
    },
    thumb: {
      src: img('ai-skin-analyser', 'skin-audit-hero-c.webp'),
      w: 1600,
      h: 1600,
      alt: 'Results screen on a phone',
    },
    thumbHover: {
      src: img('ai-skin-analyser', 'skin-audit-details-b.webp'),
      w: 1600,
      h: 1600,
      alt: 'Annotated results screen with plain-language callouts',
    },
    line: 'A booth app that scans your skin, picks your routine, and gets your email for it.',
    meta: [
      { label: 'Client', value: 'Ontario skincare distributor' },
      { label: 'Role', value: 'UX & development, solo' },
      { label: 'When', value: 'Nov 2026 · 5 days to build, 3 days live' },
      { label: 'Stack', value: 'HTML/CSS/JS, Cloudflare Workers, MediaPipe, Gemini, Google Sheets, Apps Script' },
    ],
    overview:
      'A skincare distributor asked me for something simple: get people to stop at their trade-show booth, show them the right products, and [[collect their emails]]. Oh, and keep running costs [[close to zero]]. So I built a web app. You take a [[selfie]], get an [[AI skin report]] and a [[4-step routine]] from their range, and it all lands in your inbox.',
    glance: [
      { label: 'Brief', value: 'Pull people in, recommend products, capture leads. Near-zero running cost.' },
      { label: 'What I did', value: 'Everything except staff the booth. Design, build, AI logic, live fixes.' },
      { label: 'Result', value: '300 scans and 140 leads in 3 days.' },
    ],
    challenge: {
      title: 'Five days, almost no budget.',
      body: 'I had about five days. It had to run all day on one iPad, used by people walking past who\'d never seen it before. And it had to be cheap to run, so paid skin-analysis tools were out.',
      figures: [
        {
          src: img('ai-skin-analyser', 'ai-scene-03.webp'),
          w: 864,
          h: 1152,
          alt: 'Trade-show booth with an iPad on a stand and a ring light',
          caption: 'The booth setup: one iPad on a stand with a ring light.',
          layout: 'side',
        },
      ],
    },
    quote: null,
    approach: {
      title: 'How it came together.',
      phases: [
        { name: 'Get it working', did: 'Photo in, AI analysis out, a basic report. Nothing else until that worked.' },
        { name: 'Get a usable photo', did: 'Live checks for distance, centring, head angle and lighting before the photo is taken.' },
        { name: 'Make the report worth reading', did: 'A score out of 100, a face map, 6 skin areas, and a 4-step routine from their products. Strong actives are never paired.' },
        { name: 'Make it run itself', did: 'An idle screen to catch people walking by, an emailed report, an auto-reset for the next person, and a PIN-locked staff menu.' },
        { name: 'Keep it alive', did: 'Fixed problems live during the show, then resent the reports that failed.' },
      ],
      figures: [
        {
          src: img('ai-skin-analyser', 'skin-audit-user-flow.webp'),
          w: 2400,
          h: 1350,
          alt: 'Eight-screen user flow from idle to thank-you',
          caption: 'The flow, from idle screen to thank-you.',
          mobile: [{ src: img('ai-skin-analyser', 'skin-audit-user-flow-m1.webp'), w: 1080, h: 1920 }, { src: img('ai-skin-analyser', 'skin-audit-user-flow-m2.webp'), w: 1080, h: 1920 }],
          layout: 'scroll',
        },
      ],
    },
    processLabel: 'Key screens',
    process: [
      {
        src: img('ai-skin-analyser', 'skin-audit-hero-c.webp'),
        w: 1600,
        h: 1600,
        alt: 'Results screen on a phone',
        caption: 'One concern, one score, one product.',
        layout: 'half',
      },
      {
        src: img('ai-skin-analyser', 'skin-audit-details-b.webp'),
        w: 1600,
        h: 1600,
        alt: 'Annotated results screen with plain-language callouts',
        caption: 'Plain language, big touch targets for a standing kiosk.',
        layout: 'half',
      },
    ],
    decisions: {
      items: [
        {
          title: 'Gemini through my own small proxy, not a paid vendor.',
          why: 'It was cheap, fast to build, and kept the API key off the device.',
          tradeoff: 'When Gemini got overloaded on the Saturday, scans failed until I switched to the backup model.',
        },
        {
          title: 'Google Sheets and Apps Script instead of a database and an email service.',
          why: 'Free, and done in days.',
          tradeoff: "For the first two days, reports to Hotmail, Live and Yahoo addresses bounced, because the client's domain wasn't set up to send through Google. I split sending across two accounts mid-show and resent the failed reports afterwards.",
        },
        {
          title: 'A score out of 100 built on AI grades.',
          why: 'Early results looked the same for everyone, so they felt fake. Now each 1–5 grade maps to its own score range.',
          tradeoff: "The number is a level, not a measurement, so I don't present it as one.",
        },
      ],
      figures: [
        {
          src: img('ai-skin-analyser', 'skin-audit-architecture.webp'),
          w: 2400,
          h: 1350,
          alt: 'Seven-step diagram of how the skin analyser works',
          caption: 'How it works: one selfie in, one lead out.',
          mobile: [{ src: img('ai-skin-analyser', 'skin-audit-architecture-m1.webp'), w: 1080, h: 1920 }],
          layout: 'scroll',
        },
      ],
    },
    outcome: {
      results: [
        { value: '300', label: 'scans' },
        { value: '140', label: 'leads' },
        { value: '~47%', label: 'of scans became leads' },
      ],
      source: "Client's lead sheet.",
      body: 'It ran all 3 days. Almost half the people who scanned gave us their email to get the report. The client liked it enough to add it to their own website afterwards.',
      note: 'A cosmetic skin snapshot, not medical advice. Photos are analysed, never saved.',
    },
    reflection: {
      line: 'Free tools got it built in five days. I paid for that on show day, fixing things live.',
      better: 'Set up email sending properly and test it with more than Gmail. And make the backup AI model switch on by itself.',
    },
    gallery: [
      {
        src: img('ai-skin-analyser', 'ai-scene-01.webp'),
        w: 1344,
        h: 756,
        alt: 'Trade-show booth scene with the skin analyser',
      },
      {
        src: img('ai-skin-analyser', 'ai-scene-02.webp'),
        w: 1344,
        h: 756,
        alt: 'Visitor at the skin analyser booth',
      },
      {
        src: img('ai-skin-analyser', 'skin-audit-details-a.webp'),
        w: 2400,
        h: 1350,
        alt: 'Three panels: skin score card, product picks and a selfie guide',
      },
      {
        src: img('ai-skin-analyser', 'skin-audit-hero-c.webp'),
        w: 1600,
        h: 1600,
        alt: 'Results screen on a phone',
      },
      {
        src: img('ai-skin-analyser', 'skin-audit-details-b.webp'),
        w: 1600,
        h: 1600,
        alt: 'Annotated results screen with plain-language callouts',
      },
      {
        src: img('ai-skin-analyser', 'skin-audit-user-flow.webp'),
        w: 2400,
        h: 1350,
        alt: 'Eight-screen user flow from idle to thank-you',
      },
      {
        src: img('ai-skin-analyser', 'skin-audit-architecture.webp'),
        w: 2400,
        h: 1350,
        alt: 'Seven-step diagram of how the skin analyser works',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── 02
  {
    slug: 'ai-camera',
    status: 'ready',
    title: 'AI Camera',
    sub: 'Parts search by camera',
    category: 'AI & Product',
    kind: 'Product · AI',
    role: 'Full-stack development',
    year: '2025',
    tags: ['AI', 'Computer vision', 'Python', 'SaaS'],
    cover: {
      src: img('ai-camera', 'case-study-hero.webp'),
      w: 1888,
      h: 1061,
      alt: 'Mechanic scanning a brake part with the app in a truck workshop',
      mobile: {
        src: img('ai-camera', 'hero-fan.webp'),
        w: 1695,
        h: 1080,
      },
    },
    thumb: {
      src: img('ai-camera', 'hero-fan.webp'),
      w: 1695,
      h: 1080,
      alt: 'Three app screens: live scan, match found, parts assistant',
    },
    line: 'Point your phone at a truck part. It finds the part.',
    meta: [
      { label: 'Client', value: 'Alberta-based truck parts business (unnamed)' },
      { label: 'Type', value: 'Client project, built at an agency' },
      { label: 'Role', value: 'Full-stack developer, sole developer' },
      { label: 'When', value: 'Dec 2024 – Feb 2025' },
      { label: 'Stack', value: "Python · Hugging Face model, custom-trained · OpenAI API (client's chatbot)" },
    ],
    overview:
      "Think [[Amazon Lens]], but for truck parts. The client wanted [[visual search]] that plugs into their existing website as an add-on. Point your phone at a part and it searches their product database [[live]], before you even take a photo. When it finds a match, it [[sparkles]]. You can [[scan several parts at once]] and get the results in a grid. I built the whole thing: requirements, UX flow, the recognition model, front-end and back-end.",
    glance: [
      { label: 'Brief', value: 'Visual product search for their catalogue, added onto their existing site.' },
      { label: 'What I did', value: "Requirements, UX, model research and training, front-end, back-end. I wasn't involved in client communication." },
      { label: 'Result', value: 'Delivered and integrated into their platform.' },
    ],
    challenge: {
      title: 'Teaching a model their catalogue.',
      body: "The UI was the easy part. The hard part was getting a model to look through a phone camera, recognise the exact part, and match it to the client's own database. Sometimes there'd be several parts in one frame, all needing results at once.",
      figures: [
        {
          src: img('ai-camera', 'multi-object-scan.webp'),
          w: 1184,
          h: 1080,
          alt: 'Multi-part scan detecting several parts in one frame',
          caption: 'Several parts in one frame, each one searched.',
          layout: 'side',
        },
      ],
    },
    approach: {
      title: 'How it came together.',
      phases: [
        { name: 'Map the flow', did: 'Requirements and the UX flow, from scanning to results to part details.' },
        { name: 'Build the dataset', did: "The truck parts weren't on hand, and shooting every product from every side wasn't an option. So I used other AI models to generate new angles from the product images we had - about 250 images per product, across a large catalogue." },
        { name: 'Train, test, retrain', did: 'I started with my own computer mouse as the test object, because it was on my desk and the parts weren\'t. Once the whole pipeline worked on the mouse (generate angles, train, search), I moved it onto the real catalogue and kept refining until it returned the right part reliably.' },
        { name: 'Many parts, one frame', did: 'Multi-object detection, so each part in view gets its own search.' },
        { name: 'Results and help', did: "Grid results like a shopping lens, part details, and a connection to the client's existing AI chatbot for sales and questions." },
      ],
      figures: [
        {
          src: img('ai-camera', 'how-it-works.webp'),
          w: 1920,
          h: 1080,
          alt: 'Five screens showing the flow from scan to order',
          caption: 'Point, match, check, ask, order.',
          mobile: [{ src: img('ai-camera', 'how-it-works-m1.webp'), w: 1080, h: 1920 }, { src: img('ai-camera', 'how-it-works-m2.webp'), w: 1080, h: 1920 }],
          layout: 'scroll',
        },
      ],
    },
    processLabel: 'Key screens',
    process: [
      {
        src: img('ai-camera', 'screen-1-live-scan.webp'),
        w: 743,
        h: 1649,
        alt: 'App screen: Live scan',
        label: 'Live scan',
        layout: 'carousel',
      },
      {
        src: img('ai-camera', 'screen-2-match-found.webp'),
        w: 743,
        h: 1643,
        alt: 'App screen: Match found',
        label: 'Match found',
        layout: 'carousel',
      },
      {
        src: img('ai-camera', 'screen-3-visual-matches.webp'),
        w: 741,
        h: 1632,
        alt: 'App screen: Visual matches',
        label: 'Visual matches',
        layout: 'carousel',
      },
      {
        src: img('ai-camera', 'screen-4-multi-scan.webp'),
        w: 737,
        h: 1562,
        alt: 'App screen: Multi-part scan',
        label: 'Multi-part scan',
        layout: 'carousel',
      },
      {
        src: img('ai-camera', 'screen-5-part-detail.webp'),
        w: 736,
        h: 1525,
        alt: 'App screen: Part detail',
        label: 'Part detail',
        layout: 'carousel',
      },
      {
        src: img('ai-camera', 'screen-6-parts-assistant.webp'),
        w: 736,
        h: 1527,
        alt: 'App screen: Parts assistant',
        label: 'Parts assistant',
        layout: 'carousel',
      },
    ],
    decisions: {
      items: [
        {
          title: 'Train a custom model on their catalogue.',
          why: 'Generic image search can\'t find their parts in their database. I trained a Hugging Face model in Python on about 250 generated angles per product, so it knew each part from every side.',
        },
        {
          title: 'Search while you point, no shutter button.',
          why: "It searches live from the camera, so you don't have to take a photo first. Point at a part and the match comes up.",
        },
        {
          title: 'Teach their chatbot what the camera sees.',
          why: 'The client already had an AI chatbot on OpenAI. I worked on it so it understood the camera results and the recommended products, so you can scan a part and then ask about it.',
        },
      ],
      figures: [
        {
          src: img('ai-camera', 'what-it-scans.webp'),
          w: 1026,
          h: 1026,
          alt: 'One scan identifying three different truck parts',
          caption: 'One scan, three parts, three searches.',
          layout: 'center',
        },
      ],
    },
    outcome: {
      body: "Delivered and integrated into the client's platform as an add-on to their existing site.",
    },
    reflection: null,
    gallery: [
      {
        src: img('ai-camera', 'case-study-hero.webp'),
        w: 1888,
        h: 1061,
        alt: 'Mechanic scanning a brake part with the app in a truck workshop',
      },
      {
        src: img('ai-camera', 'hero-fan.webp'),
        w: 1695,
        h: 1080,
        alt: 'Three app screens: live scan, match found, parts assistant',
      },
      {
        src: img('ai-camera', 'how-it-works.webp'),
        w: 1920,
        h: 1080,
        alt: 'Five screens showing the flow from scan to order',
      },
      {
        src: img('ai-camera', 'multi-object-scan.webp'),
        w: 1184,
        h: 1080,
        alt: 'Multi-part scan detecting several parts in one frame',
      },
      {
        src: img('ai-camera', 'what-it-scans.webp'),
        w: 1026,
        h: 1026,
        alt: 'One scan identifying three different truck parts',
      },
    ],
    aiNote:
      'Names and visuals are changed to protect the client. "TorqueLens" is a made-up name. The product, model and code are from 2024–25 and are my work.',
  },

  // ─────────────────────────────────────────────────────────────── 03
  {
    slug: 'ai-chatbot',
    status: 'ready',
    title: 'AI Chatbot',
    sub: 'Website assistant, now a SaaS',
    category: 'AI & Product',
    kind: 'Product · AI',
    role: 'Tech lead · Prompt engineering',
    year: '2025',
    tags: ['AI', 'Prompt engineering', 'Python', 'SaaS'],
    cover: {
      src: img('ai-chatbot', 'hero-desktop.webp'),
      w: 2400,
      h: 1350,
      alt: 'Three chat windows on a blue background',
      mobile: {
        src: img('ai-chatbot', 'hero-mobile.webp'),
        w: 2400,
        h: 2400,
      },
    },
    thumb: {
      src: img('ai-chatbot', 'hero-mobile.webp'),
      w: 2400,
      h: 2400,
      alt: 'One chat window on a light blue background',
    },
    thumbHover: {
      src: img('ai-chatbot', 'tile-it-sells.webp'),
      w: 2400,
      h: 2400,
      alt: 'Product cards and add to cart, right in the chat',
    },
    line: 'A website assistant that chats, answers, sells and captures leads. One build, any client.',
    meta: [
      { label: 'Type', value: 'Agency project, became its own SaaS product' },
      { label: 'Role', value: 'Tech lead. Prompt engineering and Python back-end (started on front-end, UX and design)' },
      { label: 'When', value: 'Feb – Jun 2025' },
      { label: 'Stack', value: 'OpenAI API · Python · JavaScript · AJAX · Redis · localStorage / sessionStorage' },
    ],
    overview:
      'It started with one client who wanted a friendly chatbot on their website. We built it from scratch on the [[OpenAI API]]. It talks to visitors like a person, answers their questions, helps them find their way around, and turns chats into [[leads and sales]]. Most of what makes it work is [[prompt engineering]] and the Python behind it. The agency liked it so much they turned it into a tool for any client. It went on to run on [[3 more client sites]], then became a [[SaaS product]] of its own.',
    glance: [
      { label: 'Brief', value: "A friendly helper for one client's website: answer questions, guide visitors, capture leads." },
      { label: 'What I did', value: 'Started on front-end, UX and design. Moved into prompt engineering and Python: tuning responses, shaping the chat experience and scaling the back-end. Ended as tech lead.' },
      { label: 'Result', value: 'Became a standalone SaaS tool, running on 3 more client sites.' },
    ],
    challenge: {
      title: 'One chatbot, every client.',
      body: "Once the agency wanted to reuse it, it couldn't be built around one business anymore. Every client needed something different: one wants sales, another wants leads, another just wants questions answered. So it had to ship with lots of features, and each client turns on only the ones they need. And it still had to feel like a modern chat app and talk like a person.",
      figures: [
        {
          src: img('ai-chatbot', 'mockup-couch.webp'),
          w: 895,
          h: 1120,
          alt: 'Phone showing the chatbot on a couch',
          caption: 'Built for a phone first.',
          layout: 'side',
        },
      ],
    },
    approach: {
      title: 'How it grew.',
      phases: [
        {
          name: "One client's website",
          did: 'Front-end, UX and design for the first version: a chat that answers visitor questions and helps them around the site.',
        },
        {
          name: 'Prompt engineering',
          did: 'Most of my later work went here: writing, testing and refining prompts so replies sound human, stay on task and steer toward a lead or a sale.',
        },
        {
          name: 'Python behind the chat',
          did: 'Python services to tune the responses, smooth out the chat experience and keep the back-end holding up as more clients came on.',
        },
        {
          name: 'One build for everyone',
          did: 'Rebuilt as a universal format: every feature can be switched on or off per client.',
        },
        {
          name: 'Its own product',
          did: 'Plugged into 3 more client sites, then turned into a standalone SaaS tool. By then I was leading the tech side.',
        },
      ],
      figures: [
        {
          src: img('ai-chatbot', 'architecture.webp'),
          w: 2400,
          h: 1350,
          alt: 'How it works diagram',
          caption: 'How a message moves through it.',
          mobile: [{ src: img('ai-chatbot', 'architecture-m1.webp'), w: 1080, h: 1920 }, { src: img('ai-chatbot', 'architecture-m2.webp'), w: 1080, h: 1920 }],
          layout: 'scroll',
        },
      ],
    },
    features: {
      title: 'What it can do.',
      intro: 'Every feature can be switched on or off per client.',
      groups: [
        {
          name: 'Chat',
          items: [
            'Chat list and chat page',
            'History that sticks (localStorage)',
            'Drafts kept (sessionStorage)',
            'Skeleton loading, never a blank wait',
            'Human-like typing',
          ],
        },
        {
          name: 'Answers',
          items: [
            'Comparison tables',
            'Product cards with add to cart',
            'Photo grids and link previews',
            'Clean text formatting',
          ],
        },
        {
          name: 'Interactive',
          items: ['Short quizzes', 'Multi-select chips instead of typing'],
        },
        {
          name: 'Files & media',
          items: [
            'Images, PDFs, spreadsheets and audio',
            'Up to 8 files at once',
            'Drag and drop',
            'Reads PDFs and pulls out the numbers',
            'Voice in, voice out',
          ],
        },
        {
          name: 'Editing',
          items: ['Edit a message and it regenerates', 'Rewrite and polish text'],
        },
        {
          name: 'Deep research',
          items: [
            'A second prompt pipeline',
            'Technical, results-first answers',
            'Shows its steps while it works',
          ],
        },
        {
          name: 'Support & leads',
          items: ['Inquiry form inside the chat', 'Urgent-contact path to a real person'],
        },
      ],
    },
    processLabel: 'Key screens',
    processSlideHeight: { desktop: 520, mobile: '80vw' },
    process: [
      {
        src: img('ai-chatbot', 'state-01.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Tables, not walls of text',
        label: 'Tables, not walls of text',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-02.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: A quiz that sells',
        label: 'A quiz that sells',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-03.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Tap to choose',
        label: 'Tap to choose',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-04.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Images and links',
        label: 'Images and links',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-05.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Voice in, voice out',
        label: 'Voice in, voice out',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-06.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Reads any file',
        label: 'Reads any file',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-07.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Eight files at once',
        label: 'Eight files at once',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-08.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Shows its working',
        label: 'Shows its working',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-09.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Never a blank wait',
        label: 'Never a blank wait',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-10.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Inquiries in the chat',
        label: 'Inquiries in the chat',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-11.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: A person, fast',
        label: 'A person, fast',
        layout: 'carousel',
      },
      {
        src: img('ai-chatbot', 'state-12.webp'),
        w: 2160,
        h: 2160,
        alt: 'Chat feature: Remembers everything',
        label: 'Remembers everything',
        layout: 'carousel',
      },
    ],
    decisions: {
      items: [
        {
          title: 'The prompts are the product.',
          why: "Every client gets the same model. What makes it sound human, stay on task and move people toward a lead is the prompting, so that's where most of my time went: writing, testing and refining prompts, with Python tuning the responses around them.",
        },
        {
          title: 'Every feature behind a switch.',
          why: 'Clients get a menu, not a fixed product. Each one turns on what fits their business, and we look after one codebase.',
        },
        {
          title: 'Deep research as a separate prompt.',
          why: 'Normal chat stays quick. Switch on deep research and it runs a different prompt that answers in a more technical, results-first way, showing its steps as it works.',
        },
        {
          title: 'Built from scratch, not a plugin.',
          why: "Full control over the look, the tone and the features. That's what made it possible to turn into a product.",
        },
      ],
      figures: [
        {
          src: img('ai-chatbot', 'tile-deep-research.webp'),
          w: 2400,
          h: 2400,
          alt: 'Deep research mode',
          caption: 'Deep research: a separate pipeline, results first.',
          layout: 'half',
        },
        {
          src: img('ai-chatbot', 'tile-any-file.webp'),
          w: 2400,
          h: 2400,
          alt: 'File upload in chat',
          caption: 'Images, PDFs, spreadsheets and audio, up to 8 at once.',
          layout: 'half',
        },
      ],
    },
    outcome: {
      results: [
        { value: '1 → 4', label: 'client sites, from the first build' },
        { value: '26', label: 'designed states in one chat widget' },
      ],
      source: 'Project records.',
      body: "It started as a helper on one client's website. It ended up as the agency's own SaaS tool.",
      figures: [
        {
          src: img('ai-chatbot', 'feature-map-26-states.webp'),
          w: 2400,
          h: 1350,
          alt: '26 states, one chatbot',
          caption: '26 states, one chatbot.',
          layout: 'full',
        },
      ],
    },
    reflection: null,
    gallery: [
      {
        src: img('ai-chatbot', 'mockup-desk.webp'),
        w: 1344,
        h: 756,
        alt: 'Chatting from a phone at a desk',
        caption: 'Chatting from a phone at a desk',
      },
      {
        src: img('ai-chatbot', 'mockup-kitchen.webp'),
        w: 895,
        h: 1120,
        alt: 'Getting help from the kitchen',
        caption: 'Getting help from the kitchen',
      },
      {
        src: img('ai-chatbot', 'tile-voice.webp'),
        w: 2400,
        h: 2400,
        alt: 'Voice in, voice out',
        caption: 'Voice in, voice out',
      },
      {
        src: img('ai-chatbot', 'tile-it-sells.webp'),
        w: 2400,
        h: 2400,
        alt: 'Product cards and add to cart, right in the chat',
        caption: 'Product cards and add to cart, right in the chat',
      },
      {
        src: img('ai-chatbot', 'feature-map-system.webp'),
        w: 2400,
        h: 1350,
        alt: 'Every state, one system',
        caption: 'Every state, one system',
      },
      {
        src: img('ai-chatbot', 'bot-icon.webp'),
        w: 1024,
        h: 1024,
        alt: "The bot's avatar",
        caption: "The bot's avatar",
        layout: 'icon',
      },
    ],
    aiNote:
      'Names and visuals are changed to protect the client and the product. "Selina" is a made-up name, like TorqueLens. Product images are left blank on purpose. The design and code are my work.',
  },

  // ─────────────────────────────────────────────────────────────── 04
  {
    slug: 'kronch',
    status: 'ready',
    title: 'KRONCH',
    sub: 'Protein bar brand & packaging',
    category: 'Brand & Packaging',
    kind: 'Brand · Packaging',
    role: 'Product & brand design',
    year: '2025',
    tags: ['Brand identity', 'Packaging', 'Brand voice'],
    cover: {
      src: img('kronch', 'hero-main.webp'),
      w: 2400,
      h: 1350,
      alt: 'KRONCH bars fanned over a giant wordmark on orange',
      mobile: {
        src: img('kronch', 'mockup-eating.webp'),
        w: 710,
        h: 947,
      },
    },
    thumb: {
      src: img('kronch', 'hero-3.webp'),
      w: 1344,
      h: 756,
      alt: 'Four KRONCH bars on pink, yellow, blue and green colour blocks',
    },
    thumbHover: {
      src: img('kronch', 'hero-2.webp'),
      w: 1344,
      h: 756,
      alt: 'KRONCH bars with ingredients flying on orange',
    },
    line: 'Protein that bites back.',
    meta: [
      { label: 'Client', value: 'Mumbai protein bar startup (renamed)' },
      { label: 'Type', value: 'Freelance project' },
      { label: 'Role', value: 'Product & brand designer, solo' },
      { label: 'When', value: 'Nov – Dec 2025' },
      { label: 'Tools', value: 'Adobe Creative Suite · Figma' },
    ],
    overview:
      'A Mumbai protein bar startup came to me before they even had a brand. They had the product, a long list of flavours and a clear idea of who they wanted to sell to. What they needed was an [[identity]], a [[brand voice]], and [[packaging]] that could fit a lot of flavours without looking like a mess. I sat down with the founders to understand the business, then built [[all three]].',
    glance: [
      { label: 'Brief', value: 'Brand identity, brand voice and packaging for a new protein bar brand.' },
      { label: 'What I did', value: 'Discovery with the founders, identity, voice, wrapper system and retail boxes.' },
      { label: 'Output', value: '14 flavours on one wrapper rule.' },
    ],
    challenge: {
      title: 'Fourteen flavours, one brand.',
      body: 'They had fourteen flavours, from Gulkand Rose and Kesar Badam to Blueberry Cheesecake and Dark Chocolate. Put them all on a crowded shelf and they can easily look like fourteen different brands. I needed one rule that works for every flavour and still reads as KRONCH from across the aisle, right next to the big protein brands they were up against.',
      figures: [
        {
          src: img('kronch', 'mockup-shelf-boxes.webp'),
          w: 1152,
          h: 864,
          alt: 'KRONCH retail boxes stacked on a shelf',
          caption: 'One rule, holding up on a crowded shelf.',
          layout: 'side',
        },
      ],
    },
    approach: {
      title: 'How it came together.',
      phases: [
        {
          name: 'Sit with the founders',
          did: 'Their business, goals, target audience, the flavour list, and the brands they looked up to, including a celebrity-backed protein brand.',
        },
        {
          name: 'Find the voice',
          did: 'A brand voice with some attitude, summed up in one line: "Protein that bites back."',
        },
        {
          name: 'Build the identity',
          did: 'A heavy, flat wordmark, the type system and the colour rules.',
        },
        {
          name: 'Design the wrapper system',
          did: '70% flavour colour, 30% light tint, a bite mark at the split, a huge logo, the flavour name running vertically, a 20 g protein badge and the veg mark.',
        },
        {
          name: 'Roll it out',
          did: 'Every flavour, back-of-pack nutrition panels, and retail boxes for the shelf.',
        },
      ],
      figures: [
        {
          src: img('kronch', 'sheet-identity.webp'),
          w: 2400,
          h: 1350,
          alt: 'KRONCH identity sheet with wordmark, type and tagline',
          caption: 'The identity: wordmark, type and tagline.',
          mobile: [{ src: img('kronch', 'sheet-identity-m1.webp'), w: 1080, h: 1920 }, { src: img('kronch', 'sheet-identity-m2.webp'), w: 1080, h: 1920 }],
          layout: 'scroll',
        },
      ],
    },
    flavours: {
      title: 'The flavours.',
      intro: '14 flavours, one rule. Only the colours change.',
      items: [
        { name: 'Alphonso Mango', src: img('kronch', 'scene-16.webp'), w: 1248, h: 431, main: '#FF8A00', ink: '#000000', alt: 'Alphonso Mango protein bar wrapper' },
        { name: 'Gulkand Rose', src: img('kronch', 'scene-02.webp'), w: 1248, h: 451, main: '#E8608A', ink: '#000000', alt: 'Gulkand Rose protein bar wrapper' },
        { name: 'Kesar Badam', src: img('kronch', 'scene-14.webp'), w: 1248, h: 385, main: '#F4C300', ink: '#000000', alt: 'Kesar Badam protein bar wrapper' },
        { name: 'Pista Elaichi', src: img('kronch', 'scene-10.webp'), w: 1248, h: 416, main: '#8DBF4A', ink: '#000000', alt: 'Pista Elaichi protein bar wrapper' },
        { name: 'Jamun Berry', src: img('kronch', 'scene-07.webp'), w: 1248, h: 438, main: '#4B1B5E', ink: '#FFFFFF', alt: 'Jamun Berry protein bar wrapper' },
        { name: 'Kokum Cooler', src: img('kronch', 'scene-06.webp'), w: 1248, h: 444, main: '#B5175D', ink: '#FFFFFF', alt: 'Kokum Cooler protein bar wrapper' },
        { name: 'Paan Mint', src: img('kronch', 'scene-11.webp'), w: 1248, h: 420, main: '#1F8A4C', ink: '#FFFFFF', alt: 'Paan Mint protein bar wrapper' },
        { name: 'Masala Chai', src: img('kronch', 'scene-18.webp'), w: 1182, h: 436, main: '#B06A33', ink: '#FFFFFF', alt: 'Masala Chai protein bar wrapper' },
        { name: 'Tender Coconut', src: img('kronch', 'scene-01.webp'), w: 1177, h: 436, main: '#3EC8C8', ink: '#000000', alt: 'Tender Coconut protein bar wrapper' },
        { name: 'Litchi Splash', src: img('kronch', 'scene-08.webp'), w: 1248, h: 410, main: '#FF9EB5', ink: '#000000', alt: 'Litchi Splash protein bar wrapper' },
        { name: 'Strawberry Shake', src: img('kronch', 'scene-03.webp'), w: 1057, h: 510, main: '#E8313A', ink: '#FFFFFF', alt: 'Strawberry Shake protein bar wrapper' },
        { name: 'Blueberry Cheesecake', src: img('kronch', 'scene-13.webp'), w: 1248, h: 438, main: '#2D5BE3', ink: '#FFFFFF', alt: 'Blueberry Cheesecake protein bar wrapper' },
        { name: 'Dark Chocolate', src: img('kronch', 'scene-05.webp'), w: 1183, h: 432, main: '#4A2A1C', ink: '#FFFFFF', alt: 'Dark Chocolate protein bar wrapper' },
        { name: 'Cookies & Cream', src: img('kronch', 'scene-15.webp'), w: 1179, h: 440, main: '#1A1A1A', ink: '#FFFFFF', alt: 'Cookies & Cream protein bar wrapper' },
      ],
    },
    decisions: {
      items: [
        {
          title: 'One wrapper rule for every flavour.',
          why: 'Only the colours change, so 14 flavours still read as one brand on a shelf. Adding a new flavour means picking two colours, not designing a new wrapper.',
        },
        {
          title: 'A bite out of every wrapper.',
          why: "Every wrapper has a bite mark at the colour split. It carries the tagline onto the pack, so the brand voice shows up before you've read a word.",
        },
      ],
      figures: [
        {
          src: img('kronch', 'sheet-flavours.webp'),
          w: 2400,
          h: 1350,
          alt: 'KRONCH flavour system sheet with wrapper rule and flavour list',
          caption: 'Same rule, every flavour.',
          mobile: [{ src: img('kronch', 'sheet-flavours-m1.webp'), w: 1080, h: 1920 }, { src: img('kronch', 'sheet-flavours-m2.webp'), w: 1080, h: 1920 }],
          layout: 'scroll',
        },
      ],
    },
    outcome: {
      body: 'I handed over the identity, the brand voice and the whole packaging system, from single wrappers to retail boxes.',
      figures: [
        {
          src: img('kronch', 'mockup-shelf.webp'),
          w: 1061,
          h: 756,
          alt: 'KRONCH display box full of bars',
          caption: 'Retail display box.',
          layout: 'half',
        },
        {
          src: img('kronch', 'mockup-gym-bag.webp'),
          w: 1071,
          h: 756,
          alt: 'KRONCH bar on a gym bag',
          caption: 'Where it actually gets eaten.',
          layout: 'half',
        },
      ],
    },
    gallery: [
      { src: img('kronch', 'scene-04.webp'), w: 617, h: 1152, alt: 'A bite on the go, in a mall', caption: 'A bite on the go, in a mall' },
      { src: img('kronch', 'mockup-eating.webp'), w: 710, h: 947, alt: 'A bite on the go, on the street', caption: 'A bite on the go, on the street' },
      { src: img('kronch', 'product-lineup.webp'), w: 1344, h: 756, alt: 'The range, side by side', caption: 'The range, side by side' },
      { src: img('kronch', 'hero-3.webp'), w: 1344, h: 756, alt: 'Four flavours on colour blocks', caption: 'Four flavours on colour blocks' },
      { src: img('kronch', 'hero-2.webp'), w: 1344, h: 756, alt: 'Bars with their ingredients', caption: 'Bars with their ingredients' },
      { src: img('kronch', 'scene-12.webp'), w: 1344, h: 756, alt: 'Three flavours on colour blocks', caption: 'Three flavours on colour blocks' },
      { src: img('kronch', 'scene-17.webp'), w: 1344, h: 756, alt: 'Flavour tiles', caption: 'Flavour tiles' },
      { src: img('kronch', 'scene-19.webp'), w: 1344, h: 756, alt: 'Flavour tiles', caption: 'Flavour tiles' },
      { src: img('kronch', 'scene-09.webp'), w: 1344, h: 466, alt: 'The wordmark on black', caption: 'The wordmark on black' },
    ],
    aiNote:
      'Name and visuals are changed to protect the client, with their permission. The identity, voice and packaging design are my work.',
  },

  // ─────────────────────────────────────────────────────────────── 05
  {
    slug: 'bazariya',
    status: 'ready',
    title: 'Bazariya',
    sub: 'WhatsApp-order shop site',
    category: 'Web & Commerce',
    kind: 'Web · Commerce',
    role: 'Sole developer',
    year: '2026',
    tags: ['Mobile-first', 'WhatsApp ordering', 'Admin panel', 'Supabase'],
    cover: {
      src: img('bazariya', 'hero-a-orange-fanned-phones.webp'), w: 2400, h: 1350,
      alt: 'Bazariya on three phones: home screen, product list and the WhatsApp order, over a house-and-cart icon',
      mobile: { src: img('bazariya', 'hero-c-square.webp'), w: 2400, h: 2400 },
    },
    thumb: { src: img('bazariya', 'hero-c-square.webp'), w: 2400, h: 2400, alt: 'Bazariya home screen with a product card and a WhatsApp order' },
    thumbHover: { src: img('bazariya', 'hero-b-ink-split-layout.webp'), w: 2400, h: 1350, alt: 'Bazariya wordmark next to three phone screens' },
    line: 'A shop online, without the platform.',
    meta: [
      { label: 'Client', value: 'Bazariya, a household-goods store in Surat, India' },
      { label: 'Type', value: 'Client project' },
      { label: 'Role', value: 'Sole developer. Architecture, build, database, deployment' },
      { label: 'When', value: 'Sept – Nov \'26' },
      { label: 'Stack', value: 'HTML · CSS · JavaScript · Supabase · GitHub Pages · Google Sheets · AI coding tools' },
    ],
    overview: "Bazariya is a family-run household-goods store in Surat, and it takes its orders on [[WhatsApp]]. They were answering the same two questions all day: do you have this, and how much is it? The owner wanted a [[catalogue]] customers could browse themselves, and a way to change products and prices without calling a developer. I built a [[mobile-first]] site where customers fill a [[cart]] and the order lands in the shop's WhatsApp as a [[ready-typed message]]. [[No checkout, no payment gateway, no platform fees.]] The owner runs the products from an [[admin panel]], and his edits go straight to the live site.",
    glance: [
      { label: 'Brief', value: 'Let customers browse and order without messaging the shop first. Let the owner update products himself.' },
      { label: 'What I did', value: 'Everything technical: architecture, build, admin panel, database, deployment and debugging.' },
      { label: 'Result', value: 'Live, with 2,370+ products the owner manages himself.' },
    ],
    challenge: {
      title: 'A real shop, not a demo.',
      body: "The supplier's price list had 2,370+ items, and the shop's customers think in item numbers and shop on their phones. The owner isn't technical, and I'm in Canada while the shop is in India, so whatever I built had to run without me. And there was no budget for a platform or monthly fees.",
      figures: [
        { src: img('bazariya', 'square-3-1c-mobile.webp'), w: 1600, h: 1600, alt: 'Six mobile screens fanned out: departments, product list, cart, home, delivery area and WhatsApp', caption: 'Built for one thumb: browse, search, fill a cart, send on WhatsApp.', layout: 'side' },
      ],
    },
    quote: null,
    approach: {
      title: 'How it came together.',
      phases: [
        { name: 'Brief and design', did: 'A written build brief, a style guide and page designs before any code.' },
        { name: 'First build', did: 'A working catalogue: search, cart, WhatsApp ordering, Hindi and Gujarati. It worked, but it looked unfinished next to the designs.' },
        { name: 'Stop and compare', did: 'Listed every gap between the design and the build before writing more code, then kept extending the same codebase instead of starting over.' },
        { name: 'Real product data', did: "Turned the supplier's 2,370+ item price list into a spreadsheet with pricing formulas and Hindi and Gujarati names." },
        { name: 'Admin panel and database', did: "Moved from a static file to Supabase so the owner's edits show up on the live site." },
        { name: 'Ship and polish', did: "Deployed, connected the shop's WhatsApp number, set up a daily ping so the free database never sleeps, then added pagination, bulk edit and language fixes." },
      ],
      figures: [
        { src: img('bazariya', 'user-flow-how-an-order-happens.webp'), w: 2400, h: 1350, alt: 'Six-step order flow from browsing to the shop confirming on WhatsApp', caption: 'How an order happens, from browsing to a confirmed order.', layout: 'scroll' },
      ],
    },
    features: {
      title: 'What it does.',
      intro: 'A shop site and an admin panel, on free tools.',
      groups: [
        { name: 'For customers', items: ['Search by product name or item number', 'One-tap add to cart', 'Order sent as a ready-typed WhatsApp message', 'Product names in English, Hindi and Gujarati'] },
        { name: 'For the owner', items: ['Search and edit any product', 'Bulk edit that only touches the checked rows', 'Discount prices and stock toggles', 'Delivery areas', 'CSV upload straight to the database'] },
        { name: 'Behind the scenes', items: ['Supabase database, login and photo storage', 'Timeouts so a slow database call never hangs the page', 'A daily ping so the free plan never pauses'] },
      ],
    },
    processLabel: 'Key screens',
    process: [
      { src: img('bazariya', 'square-3-4b-whatsapp.webp'), w: 2400, h: 2400, alt: 'Cart screen turning into a pre-filled WhatsApp order message', caption: 'One tap. The cart becomes the order, already typed in WhatsApp.', layout: 'half' },
      { src: img('bazariya', 'square-3-3c-admin.webp'), w: 2400, h: 2400, alt: 'Admin product table with search, bulk edit, stock toggle and discount price called out', caption: 'The admin panel: search, bulk edit, stock and discounts in one table.', layout: 'half' },
      { src: img('bazariya', '3-2c-desktop.webp'), w: 1600, h: 1200, alt: 'Bazariya home page on desktop and mobile side by side', caption: 'Mobile first, then stretched to desktop.', layout: 'full' },
    ],
    decisions: {
      items: [
        { title: 'A WhatsApp message instead of a checkout.', why: "It's how the shop already sells, and it costs nothing to run.", tradeoff: "No online payment, every order is confirmed by hand, and there's no count of how many orders came through the site." },
        { title: 'Moving to a database halfway through.', why: 'The owner had to be able to edit products himself and have them go live.', tradeoff: "It's the main reason we missed the pre-Diwali launch, and it brought a login bug and a free-plan pause to fix." },
        { title: 'Free tools, plus a daily ping.', why: "Supabase's free plan pauses when it's quiet, so a scheduled ping keeps it awake. The alternative needed a paid plan with a card on file.", tradeoff: 'The site depends on an outside ping service, and the code repository has to be public.' },
      ],
      figures: [
        { src: img('bazariya', 'wireframes-c-numbered-decisions.webp'), w: 2400, h: 1350, alt: 'Early wireframes of home, product list and cart with five numbered design decisions', caption: 'Early wireframes and the five design decisions behind them.', layout: 'scroll' },
      ],
    },
    outcome: {
      results: [
        { value: '2,370+', label: 'products live' },
        { value: 'Nov \'26', label: 'went live' },
        { value: 'Free', label: 'plans for hosting and database' },
      ],
      source: 'Product database, Nov 12 2026.',
      body: 'The owner now changes products and prices himself, and orders show up in WhatsApp already typed out. We wanted to launch before Diwali. We missed it by about a week.',
      note: 'No order or traffic numbers yet.',
      figures: [
        { src: img('bazariya', 'hero-b-ink-split-layout.webp'), w: 2400, h: 1350, alt: 'Bazariya wordmark with catalogue, admin and WhatsApp orders, next to three phone screens', layout: 'full' },
      ],
    },
    reflection: {
      line: 'Switching to a database mid-build was the right call, but it cost us the Diwali launch.',
      better: 'Decide on the database before setting a public launch date. Design the phone screens first, and get product photos before the build starts.',
    },
    gallery: [
      { src: img('bazariya', 'design-system-vertical.webp'), w: 1440, h: 1800, alt: 'Bazariya design system: colours, type, components and icons' },
      { src: img('bazariya', 'hero-c-square.webp'), w: 2400, h: 2400, alt: 'Bazariya home screen with a product card and a WhatsApp order' },
      { src: img('bazariya', 'hero-a-orange-fanned-phones.webp'), w: 2400, h: 1350, alt: 'Bazariya on three phones over a house-and-cart icon' },
      { src: img('bazariya', 'square-3-1c-mobile.webp'), w: 1600, h: 1600, alt: 'Six mobile screens fanned out' },
    ],
    aiNote: 'Screens are design mockups with sample products and prices. AI coding tools wrote a large share of the code. The architecture, database, deployment and debugging were my work.',
  },

  // ─────────────────────────────────────────────────────────────── 06
  {
    slug: 'catalogue-pipeline',
    status: 'ready',
    title: 'Catalogue Pipeline',
    sub: '28,000+ products to Shopify',
    category: 'Data & Automation',
    kind: 'Data · Automation',
    role: 'Pipeline automation',
    year: '2025',
    tags: ['Python', 'Shopify API', 'GraphQL', 'MySQL', 'Image pipeline'],
    cover: { src: img('catalogue-pipeline', 'case-study-heroes.webp'), w: 2400, h: 1350, alt: 'Diagram: spreadsheet to Python to database to Shopify store, with an image pipeline branch. 28,000+ products, one pipeline.' },
    thumb: { src: img('catalogue-pipeline', 'case-study-heroes.webp'), w: 2400, h: 1350, alt: '28,000+ products, one pipeline' },
    line: '28,000+ products into Shopify. Nightly updates in minutes, not hours.',
    meta: [
      { label: 'Client', value: 'Large retailer (unnamed)' },
      { label: 'Type', value: 'Client project, built at an agency' },
      { label: 'Role', value: 'Pipeline automation developer, sole developer' },
      { label: 'When', value: 'Jul – Sept 2025' },
      { label: 'Stack', value: 'Python · Shopify GraphQL Bulk API · Shopify REST API (async) · Python multiprocessing · MySQL (phpMyAdmin) · Windows batch file · WebP' },
    ],
    overview: "A large retailer had over [[28,000 products]] sitting in a spreadsheet and needed them in [[Shopify]]. And that was just the first batch. The same pipeline had to handle a much bigger catalogue later. I mapped what was in the sheet against what they wanted in the store, set up the database and the Shopify store, and wrote the [[Python]] that pushes products straight in. After that, any change in the database reaches the store with [[one click]], from the client's PC or his phone, or overnight on its own. Along the way I cut a full upload from almost [[4 hours to about 15 minutes]], and updating existing products to a few minutes.",
    glance: [
      { label: 'Brief', value: 'Get 28,000+ products into Shopify, keep them in sync, and be ready for a much bigger catalogue.' },
      { label: 'What I did', value: 'Data mapping, database and store setup, the Python sync, the image pipeline and the speed work.' },
      { label: 'Result', value: 'Delivered and integrated into their system. Updating existing products down from 3 h 45 min to 1–5 min.' },
    ],
    challenge: {
      title: 'Built for more than 28,000.',
      body: "The 28,000 products were only the start, so the pipeline had to hold up at a much bigger scale. Shopify limits how fast you can call its API, so pushing products one at a time was slow, and uploads failed or created duplicates. And the image column didn't even have image files. Every image link was stored as a hexadecimal string.",
      figures: [
        // HELD until re-export (book cover in image): { src: img('catalogue-pipeline', 'pipeline-and-sync2.webp'), w: 2400, h: 1350, alt: 'Six-stage image pipeline: hex string, decode, base64, WebP, compress, upload to Shopify', caption: 'Hex in. Product photo out.', layout: 'scroll' },
      ],
    },
    quote: null,
    approach: {
      title: 'How it came together.',
      phases: [
        { name: 'Map the data', did: 'Listed every field in the sheet against what the client wanted in the store.' },
        { name: 'Set up', did: 'A MySQL database (phpMyAdmin) as the source of truth, plus the basic Shopify store setup.' },
        { name: 'Push products in', did: 'Python on the Shopify API, adding products straight to the store.' },
        { name: 'Fix the images', did: "Hex string to base64, base64 to WebP, compressed to the client's requirements, then attached to the product." },
        { name: 'Sync on demand', did: "Add, update or delete in the database, click a batch file, and the store follows. It works from the client's PC and from his phone." },
        { name: 'Make it fast', did: 'Moved full uploads to the GraphQL Bulk API, made the nightly run update only what changed, and spread the work across every CPU core.' },
      ],
      figures: [
        { src: img('catalogue-pipeline', 'pipeline-and-sync1.webp'), w: 2400, h: 1350, alt: 'Sync diagram: MySQL database, triggered by a one-click batch file or a nightly run, through a Python script and the Shopify Admin API to create, update and delete store products', caption: 'One source of truth. Two ways to sync.', layout: 'scroll' },
      ],
    },
    decisions: {
      items: [
        { title: 'Bulk import instead of one-by-one calls.', why: "Pushing products one at a time through the REST API took 3 hours 45 minutes for the full catalogue and kept running into Shopify's rate limits. The GraphQL Bulk API takes the whole batch as one job: 10 to 15 minutes." },
        { title: 'Only update what changed.', why: 'The nightly run used to re-upload all 28,000 products. Now it finds the few hundred that actually changed and updates only those: 1 to 5 minutes instead of 3 hours 45 minutes.' },
        { title: 'The database owns the catalogue.', why: "One place to add, update or delete, and the store mirrors it. No one edits products in Shopify directly.", tradeoff: "By the client's requirement, the sync only runs from his PC and his phone, signed in with the platform's credentials." },
      ],
      figures: [
        // HELD until re-export (book cover in image): { src: img('catalogue-pipeline', 'pipeline-and-sync.webp'), w: 2400, h: 2400, alt: 'Six-stage image pipeline, square version', caption: 'Six automated steps per image.', layout: 'half' },
      ],
    },
    outcome: {
      results: [
        { value: '10–15 min', label: 'full upload, down from 3 h 45 min' },
        { value: '1–5 min', label: 'updating existing products, down from 3 h 45 min' },
        { value: '28,000+', label: 'products in the first batch' },
      ],
      source: 'Pipeline run times, before and after.',
      body: "Delivered and plugged into the client's system, and ready for the much bigger catalogue coming next.",
    },
    reflection: null,
    gallery: [
      { src: img('catalogue-pipeline', 'case-study-heroes.webp'), w: 2400, h: 1350, alt: '28,000+ products, one pipeline' },
      { src: img('catalogue-pipeline', 'pipeline-and-sync1.webp'), w: 2400, h: 1350, alt: 'Sync diagram from database to Shopify' },
      // HELD until re-export (book cover in image): { src: img('catalogue-pipeline', 'pipeline-and-sync2.webp'), w: 2400, h: 1350, alt: 'Six-stage image pipeline: hex string to Shopify upload' },
      // HELD until re-export (book cover in image): { src: img('catalogue-pipeline', 'pipeline-and-sync.webp'), w: 2400, h: 2400, alt: 'Six-stage image pipeline, square version' },
    ],
    aiNote: "The client isn't named, and details are kept general at their request. Diagrams are presentation graphics made for this case study. The pipeline and code are my work.",
  },

  // ─────────────────────────────────────────────────────────────── 07
  {
    slug: 'nova-max',
    status: 'ready',
    title: 'Nova Max',
    sub: 'Colour-field brand site',
    category: 'Web & Commerce',
    kind: 'Web design',
    role: 'Lead product & UX design',
    year: '2026',
    tags: ['Web design', 'Mobile', 'Design system'],
    cover: {
      src: img('nova-max', 'mockup-a.webp'), w: 1344, h: 756,
      alt: 'Nova Max catalogue page on a laptop against an orange backdrop',
      mobile: { src: img('nova-max', 'nova-max-tiles4.webp'), w: 2160, h: 2160 },
    },
    thumb: { src: img('nova-max', 'nova-max-tiles4.webp'), w: 2160, h: 2160, alt: 'Nova Max home page on a phone, orange background' },
    thumbHover: { src: img('nova-max', 'screen-01.webp'), w: 1920, h: 1080, alt: 'Nova Max home page on desktop and phone' },
    line: 'Breezy by design. Loud in flavour.',
    meta: [
      { label: 'Client', value: 'US vape brand' },
      { label: 'Type', value: 'Client project, cancelled before launch. Shown with permission' },
      { label: 'Role', value: 'Lead product & UX designer, in a team' },
      { label: 'When', value: 'Feb – Mar 2026' },
      { label: 'Scope', value: 'Desktop and mobile design · 5 pages' },
    ],
    overview: "A US vape brand wanted a website that felt [[loud and colourful]]: [[big type]], [[full-bleed colour]] and lots of flavours on show. It also had to handle the age and legal rules that come with a nicotine product. I led the [[product and UX design]] across five pages, on desktop and mobile: home, catalogue, features, contact and legal. The client ran out of funding before launch and gave permission to show the work.",
    glance: [
      { label: 'Brief', value: 'A bold brand site that sells the flavours and handles the legal side properly.' },
      { label: 'What I did', value: 'Led product and UX design across desktop and mobile.' },
      { label: 'What happened', value: 'Designed in full, then cancelled before launch when funding stopped.' },
    ],
    challenge: null,
    quote: null,
    approach: {
      title: 'Five pages, one system.',
      phases: [
        { name: 'Home', did: 'Big type, full-bleed colour and the product front and centre.' },
        { name: 'Catalogue', did: 'A flavour grid that does the selling, with a featured flavour on rotation.' },
        { name: 'Features', did: 'Device features, modes and hardware, one idea per block.' },
        { name: 'Contact', did: 'Wholesale and retail enquiries, FAQs and an age notice.' },
        { name: 'Legal', did: 'Terms, age verification, privacy, shipping and product compliance, written to be read.' },
      ],
      figures: [
        { src: img('nova-max', 'nova-max-heroes-21.webp'), w: 2400, h: 1350, alt: 'Five phones showing the home, catalogue, features, contact and legal pages', caption: 'The five pages on mobile.', layout: 'scroll' },
      ],
    },
    processLabel: 'Key screens',
    process: [
      { src: img('nova-max', 'nova-max-heroes-22.webp'), w: 2400, h: 1350, alt: 'Nova Max home page on desktop with the catalogue on a phone, next to the line Breezy by design, loud in flavour', caption: 'The home page, desktop and mobile.', layout: 'full' },
      { src: img('nova-max', 'nova-max-heroes-2.webp'), w: 2400, h: 2400, alt: 'Home, catalogue and contact pages stacked in browser windows', caption: 'Home, catalogue, contact.', layout: 'half' },
      { src: img('nova-max', 'mockup-c.webp'), w: 1027, h: 756, alt: 'Legal page on a desktop monitor with a 21+ nicotine warning banner', caption: 'Legal, with the age warning up top where it belongs.', layout: 'half' },
    ],
    decisions: null,
    outcome: {
      results: [],
      body: 'We finished the full desktop and mobile design. Then the funding stopped before it got built. The client was happy for me to show it here.',
    },
    reflection: null,
    gallery: [
      { src: img('nova-max', 'screen-01.webp'), w: 1920, h: 1080, alt: 'Nova Max home page on desktop and phone, orange background' },
      { src: img('nova-max', 'mockup-b.webp'), w: 1344, h: 756, alt: 'Catalogue page on a laptop, flat lay on red with colour swatches' },
      { src: img('nova-max', 'nova-max-tiles4.webp'), w: 2160, h: 2160, alt: 'Nova Max home page on a phone' },
    ],
    aiNote: 'Shown with the client\'s permission. The page designs on the screens are from the project.',
  },

  // ─────────────────────────────────────────────────────────────── 08
  {
    slug: 'aeropuff',
    status: 'ready',
    title: 'aeroPUFF',
    sub: 'Packaging system',
    category: 'Brand & Packaging',
    kind: 'Brand · Packaging',
    role: 'Product & brand design',
    year: '2026',
    tags: ['Brand identity', 'Packaging', 'Dielines'],
    cover: {
      src: img('aeropuff', 'hero-wide.webp'),
      w: 1344,
      h: 756,
      alt: 'aeroPUFF wordmark next to orange, blue and pink boxes floating among coloured spheres on dark navy',
      mobile: { src: img('aeropuff', 'ai-scene-09.webp'), w: 864, h: 1152 },
    },
    thumb: { src: img('aeropuff', 'hero-square.webp'), w: 1024, h: 1024, alt: 'A pink aeroPUFF box next to its flat, unfolded dieline' },
    thumbHover: { src: img('aeropuff', 'ai-scene-01.webp'), w: 1152, h: 864, alt: 'Rows of aeroPUFF boxes on a store shelf' },
    line: 'A disposable vape brand, from logo to dieline.',
    meta: [
      { label: 'Type', value: 'Personal project. aeroPUFF is a made-up brand' },
      { label: 'Role', value: 'Product & brand designer, solo' },
      { label: 'When', value: 'Jun – Aug 2026' },
      { label: 'Scope', value: 'Logo · box system · spec and warning panels · print dielines' },
      { label: 'Tools', value: 'Figma' },
    ],
    overview:
      "While designing a website for a US vape brand, I spent a lot of time looking at disposable vape packaging. Most of it is loud, cluttered and hard to read. aeroPUFF is my answer to that: a [[made-up brand]] I designed [[end to end]]. A logo, [[one box system]] that works for every flavour, the [[spec and warning panels]] a real nicotine product needs, and [[flat dielines]] ready for print. Then I put it on shelves and in people's hands to see if it holds up.",
    glance: [
      { label: 'Brief (my own)', value: 'A disposable vape brand that stands out on a crowded counter and still reads clearly.' },
      { label: 'What I did', value: 'Everything: logo, box system, panels, dielines and the scenes.' },
      { label: 'Output', value: 'One box layout for every flavour, from front panel to dieline.' },
    ],
    challenge: {
      title: 'Loud, but readable.',
      body: "Disposable vape boxes are small, and they carry a lot: the brand, the flavour, the specs, and a nicotine warning that can't be hidden. On a store shelf they sit in long rows next to dozens of other brands, and most of them fight for attention by adding more. I wanted the opposite: one strong layout where every box is clearly the same brand, the flavour reads from across the store, and the warning is part of the design instead of an afterthought.",
      figures: [
        {
          src: img('aeropuff', 'ai-scene-01.webp'),
          w: 1152,
          h: 864,
          alt: 'Rows of lime and orange aeroPUFF boxes on a store shelf',
          caption: 'The real test: a full shelf, read from a few steps away.',
          layout: 'side',
        },
      ],
    },
    quote: null,
    approach: {
      title: 'Logo to dieline.',
      phases: [
        { name: 'Logo', did: 'A heavy stacked wordmark with a small device-and-bubbles mark. It works in black, in white and in flavour colour.' },
        { name: 'Box system', did: 'One layout for every flavour: big logo, flavour name up the side, warning box at the bottom. Only the colour changes.' },
        { name: 'Panels', did: 'Spec panel with nicotine, puffs, e-liquid and battery, power modes, a flavour profile in dots, and the warnings.' },
        { name: 'Dielines', did: 'Flat, measured dielines for each box, ready to send to print.' },
        { name: 'Scenes', did: "Product and lifestyle scenes to see how the boxes read on a shelf and in someone's hand." },
      ],
      figures: [
        { src: img('aeropuff', 'logo.webp'), w: 1840, h: 480, alt: 'aeroPUFF wordmark on off-white, black and lime', caption: 'The wordmark, three ways.', layout: 'full' },
        { src: img('aeropuff', 'widen-open-box-1.webp'), w: 2170, h: 2364, alt: 'Blue Razz Ice flat dieline with measurements', caption: 'Blue Razz Ice, flat and measured.', layout: 'half' },
        { src: img('aeropuff', 'widen-open-box-3.webp'), w: 2170, h: 2364, alt: 'Pink Kiwi flat dieline with measurements', caption: 'Pink Kiwi. Same dieline, new colour.', layout: 'half' },
      ],
    },
    processLabel: 'The range',
    processSlideHeight: { desktop: 560, mobile: '90vw' },
    process: [
      { src: img('aeropuff', 'ai-scene-04.webp'), w: 864, h: 1152, alt: 'Blue Razz Ice aeroPUFF box', label: 'Blue Razz Ice', layout: 'carousel' },
      { src: img('aeropuff', 'ai-scene-06.webp'), w: 864, h: 1152, alt: 'Peach Melon Rush aeroPUFF box', label: 'Peach Melon Rush', layout: 'carousel' },
      { src: img('aeropuff', 'ai-scene-08.webp'), w: 864, h: 1152, alt: 'Banana Taffy Freeze aeroPUFF box', label: 'Banana Taffy Freeze', layout: 'carousel' },
      { src: img('aeropuff', 'ai-scene-07.webp'), w: 864, h: 1152, alt: 'Back of a pink aeroPUFF box with the spec panel', label: 'Pink Kiwi, back', layout: 'carousel' },
      { src: img('aeropuff', 'ai-scene-03.webp'), w: 864, h: 1152, alt: 'A person holding a Watermelon Chill aeroPUFF box on a city street', label: 'Watermelon Chill, in hand', layout: 'carousel' },
      { src: img('aeropuff', 'ai-scene-05.webp'), w: 864, h: 1152, alt: 'Two people holding Peach Melon Rush and Banana Taffy Freeze boxes', label: 'Two flavours, one brand', layout: 'carousel' },
      { src: img('aeropuff', 'ai-scene-10.webp'), w: 864, h: 1152, alt: 'A person at a cafe table looking at a Blue Razz Ice box', label: 'Blue Razz Ice, out and about', layout: 'carousel' },
    ],
    decisions: {
      items: [
        { title: 'One layout, only the colour changes.', why: 'Every flavour uses the same grid, so a row of boxes reads as one brand. A new flavour means picking a colour, not designing a new box.' },
        { title: 'The warning is part of the design.', why: "Instead of squeezing the nicotine warning in at the end, it gets its own white box in the same spot on every flavour. It's clear, and it makes the front look more ordered, not less." },
        { title: 'Flavour in dots, not words.', why: 'Ice, sweetness and throat hit shown as simple dot ratings, so you can compare two flavours at a glance without reading a description.' },
      ],
      figures: [
        { src: img('aeropuff', 'ai-scene-02.webp'), w: 1344, h: 756, alt: 'Blue, lime and pink aeroPUFF boxes standing on a dark reflective surface', caption: 'Three flavours, one layout.', layout: 'full' },
        { src: img('aeropuff', 'flavor-1-f.webp'), w: 776, h: 1354, alt: 'Front Package Design - Blue Razz Ice box front panel', caption: 'Front Package Design', layout: 'half' },
        { src: img('aeropuff', 'flavor-1-b.webp'), w: 776, h: 1354, alt: 'Back Package Design - Blue Razz Ice box back panel with specs and warnings', caption: 'Back Package Design', layout: 'half' },
      ],
    },
    outcome: null,
    reflection: null,
    gallery: [
      { src: img('aeropuff', 'hero-square.webp'), w: 1024, h: 1024, alt: 'A pink aeroPUFF box next to its flat, unfolded dieline' },
      { src: img('aeropuff', 'ai-scene-09.webp'), w: 864, h: 1152, alt: 'A person holding a Watermelon Chill aeroPUFF box' },
      { src: img('aeropuff', 'logo2.webp'), w: 600, h: 480, alt: 'aeroPUFF logo on black', layout: 'icon' },
      { src: img('aeropuff', 'logo3.webp'), w: 600, h: 480, alt: 'aeroPUFF logo on lime', layout: 'icon' },
    ],
    aiNote:
      'A personal project. aeroPUFF is a made-up brand. The logo, packaging system, panels and dielines are my work.',
  },
];

const getProject = (slug) => projects.find((p) => p.slug === slug);
