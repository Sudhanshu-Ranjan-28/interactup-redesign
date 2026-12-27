/*
 * InteractUp Redesign — Content & Configuration (data.js)
 * Plain JavaScript data module. Edit text, links, or initiatives here
 * without touching layout or application logic.
 * All copy, stats, forms, and URLs come directly from interactup.in
 * and interactup.in/immersion.html.
 */

window.INTERACTUP_DATA = {
  brand: {
    name: "InteractUp",
    tagline: "The stage is yours.",
    logo: "./assets/logo.png",
    heroQuote: "You don't have to be great to start, but you have to start to be great.",
    heroSummary:
      "A 100% free global public speaking and leadership community built for students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), working professionals, and founders to conquer stage fear, master impromptu speaking and debates, execute live industry projects, and connect worldwide.",
    stats: [
      { value: "6,000+", label: "Community members" },
      { value: "45+", label: "Campuses and chapters" }
    ]
  },

  links: {
    site: "https://interactup.in",
    immersion: "https://interactup.in/immersion.html",
    whatsappJoin: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
    whatsappBooth: "https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t",
    whatsappPartnerBase: "https://wa.me/918383848516",
    pitchDeckForm: "https://forms.gle/HYiU5XBBmQqhFTzx6",
    mindNutrientsForm: "https://forms.gle/HPDf9FKAobU9k91t7",
    linkedin: "https://www.linkedin.com/company/interactup/",
    instagram: "https://www.instagram.com/interactup/"
  },

  audiences: {
    student: {
      id: "student",
      label: "Student",
      kicker: "For students across every discipline",
      note: "Free clubs, weekly fluency batches, live speaking rounds, and peer-led circles built to turn stage fear into composure.",
      ctaLabel: "Join Official WhatsApp",
      ctaHref: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
      secondaryLabel: "Try 30s Speaker Booth",
      secondaryTarget: "#speak",
      sectionOrder: ["speak", "circle", "explore", "streak", "projects", "colleges", "launchpad", "faq"]
    },
    college: {
      id: "college",
      label: "College",
      kicker: "For universities, deans, IQAC & placement cells",
      note: "Launch an official campus chapter with 7 partner benefits and customizable 2 to 7 day New Delhi immersion programmes.",
      ctaLabel: "Estimate Immersion Cohort",
      ctaTarget: "#estimator",
      secondaryLabel: "See 7 Chapter Benefits",
      secondaryTarget: "#colleges",
      sectionOrder: ["colleges", "projects", "explore", "circle", "speak", "streak", "launchpad", "faq"]
    },
    company: {
      id: "company",
      label: "Company",
      kicker: "For brands, ops teams & campus partners",
      note: "Deploy trained multidisciplinary student cohorts across 45+ Indian cities for audits, field research, activations, and case leagues.",
      ctaLabel: "Partner on WhatsApp",
      ctaHref: "https://wa.me/918383848516?text=Hi%20InteractUp%20team!%20I%27d%20like%20to%20discuss%20a%20live%20project%20or%20corporate%20collaboration.",
      secondaryLabel: "View 6 Project Tracks",
      secondaryTarget: "#projects",
      sectionOrder: ["projects", "colleges", "explore", "speak", "circle", "launchpad", "streak", "faq"]
    },
    founder: {
      id: "founder",
      label: "Founder",
      kicker: "For early-stage founders & student builders",
      note: "Weekly accountability check-ins, co-founder matchmaking, pitch showcases, and invite-only peer learning circles.",
      ctaLabel: "Submit Pitch Deck",
      ctaHref: "https://forms.gle/HYiU5XBBmQqhFTzx6",
      secondaryLabel: "Explore Startup Launchpad",
      secondaryTarget: "#launchpad",
      sectionOrder: ["launchpad", "circle", "explore", "projects", "speak", "streak", "colleges", "faq"]
    }
  },

  categories: [
    { id: "all", label: "All (13)" },
    { id: "soft", label: "Soft Skills & Stage" },
    { id: "hard", label: "Hard Skills & Careers" },
    { id: "exec", label: "Execution & Startups" },
    { id: "community", label: "Wellness & Global" }
  ],

  initiatives: [
    {
      id: "core-student-community",
      name: "Core Student Community",
      category: "soft",
      categoryLabel: "Soft Skills & Stage",
      cost: "Free",
      duration: "Ongoing cohorts",
      summary: "Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.",
      details: "Open to undergraduate and postgraduate students from Engineering, Medical, Law, Management, Commerce, Arts & Sciences. Pairs peer-led speaking practice with structured career readiness, CV workshops, and national competitions.",
      benefits: [
        "Mock interviews and interview-crack preparation",
        "National speaking competitions and case leagues",
        "CV building, internships, freelancing, and volunteering pathways",
        "Cross-stream peer learning and latest AI updates"
      ],
      actionLabel: "Join WhatsApp Community",
      actionUrl: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
    },
    {
      id: "interactup-professionals",
      name: "InteractUp Professionals",
      category: "hard",
      categoryLabel: "Hard Skills & Careers",
      cost: "Free community",
      duration: "Monthly meetups",
      summary: "Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.",
      details: "Domain-specific circles across Engineering, Medical, Law, Management, Finance, and Tech. Combines online and offline city meetups with a Saving & Investment Community and project or freelancing opportunities.",
      benefits: [
        "Cross-industry referrals and transition guidance",
        "City networking meetups across domains",
        "Saving and investment peer community",
        "Additional project and freelancing opportunities"
      ],
      actionLabel: "Join City Meetups Form",
      actionUrl: "https://forms.gle/VrsZXdP883nYTSEh6"
    },
    {
      id: "fluency-sessions",
      name: "Fluency & Weekend Sessions",
      category: "soft",
      categoryLabel: "Soft Skills & Stage",
      cost: "Free coaching",
      duration: "Weekly batches & weekends",
      summary: "Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear — 100% free.",
      details: "Small-group coaching led by certified trainer Mrs. Shweta Shukla (batch size capped at 4 participants for personalized diagnostic feedback) alongside Saturday & Sunday Weekend Active Showcases covering JAM, debates, and open fluency rounds.",
      benefits: [
        "3 intensive training slots (Mon, Wed, Fri) capped at 4 peers",
        "Weekend debates, speech contests, and extempore battles",
        "Body language guidance and personalized diagnostic feedback",
        "Verified winner certificates and Inner Circle pathway"
      ],
      actionLabel: "Apply for Fluency Batch",
      actionUrl: "https://forms.gle/SZy3e6jAoV2F4b1NA"
    },
    {
      id: "mind-nutrients",
      name: "Mind Nutrients",
      category: "hard",
      categoryLabel: "Hard Skills & Careers",
      cost: "Invite only",
      duration: "Weekly sessions",
      summary: "Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.",
      details: "Close-knit learning circles of 6–7 student builders. Every week, each member studies a modern framework (AI workflows, policy & law, healthcare/tech systems, strategy, valuation) and teaches it in 10 minutes.",
      benefits: [
        "Cover 6+ complex modern topics in 1 hour weekly",
        "Sharpens rapid thought structuring under strict timers",
        "Accelerates upskilling by teaching others what you learn",
        "Builds durable, zero-jealousy peer networks"
      ],
      actionLabel: "Apply for Invite",
      actionUrl: "https://forms.gle/HPDf9FKAobU9k91t7"
    },
    {
      id: "live-projects",
      name: "Live Projects",
      category: "exec",
      categoryLabel: "Execution & Startups",
      cost: "Partner & cohort led",
      duration: "Project-based",
      summary: "Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.",
      details: "Vetted pan-India cohorts of multidisciplinary student leaders execute structured on-ground assignments across Indian cities—bridging academic theory with verifiable field execution.",
      benefits: [
        "Mystery audits, fixed asset audits, and stock audits",
        "Pan-India market and youth consumer research",
        "Campus activation drives across 45+ colleges",
        "Direct corporate collaborations and managed competitions"
      ],
      actionLabel: "Enquire on WhatsApp",
      actionUrl: "https://wa.me/918383848516?text=Hi%20InteractUp%20team!%20I%27d%20like%20to%20enquire%20about%20Live%20Projects."
    },
    {
      id: "inspiretalk",
      name: "InspireTalk",
      category: "hard",
      categoryLabel: "Hard Skills & Careers",
      cost: "Free sessions",
      duration: "Scheduled talks",
      summary: "Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.",
      details: "Direct conversations with practitioners across corporate leadership and entrepreneurship, focused on practical decisions, career pivots, and real-world execution rather than generic motivation.",
      benefits: [
        "Candid playbooks from industry leaders, VPs, and founders",
        "Live Q&A access inside community talks",
        "Career lessons spanning multiple sectors",
        "Free attendance for active community members"
      ],
      actionLabel: "Join WhatsApp for Schedule",
      actionUrl: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
    },
    {
      id: "theatre-group",
      name: "Theatre Group",
      category: "soft",
      categoryLabel: "Soft Skills & Stage",
      cost: "Free",
      duration: "Weekend practice",
      summary: "Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.",
      details: "Open for absolute beginners. Practice creative expression, verbal projection, and interactive storytelling through virtual script-reading rounds and performance exercises.",
      benefits: [
        "Virtual scriptwriting and script-reading workshops",
        "Vocal projection and body language exercises",
        "Creative performance rounds without judgment",
        "Welcoming community for writers, actors, and artists"
      ],
      actionLabel: "Apply to Theatre Group",
      actionUrl: "https://forms.gle/PW6s6u4vn4RMKpxs8"
    },
    {
      id: "linkedin-branding",
      name: "LinkedIn Personal Branding",
      category: "hard",
      categoryLabel: "Hard Skills & Careers",
      cost: "Paid (₹2,500)",
      duration: "Lifetime access",
      summary: "Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.",
      details: "A collaborative, ego-free mastermind group offering weekly content prompts, profile audit directories, algorithm updates, and mutual amplification.",
      benefits: [
        "Detailed profile header audits and CV reviews",
        "Weekly content prompts for organic visibility",
        "Algorithm updates and joint mastermind sessions",
        "Lifetime peer alliance and amplification support"
      ],
      actionLabel: "Open Program Link",
      actionUrl: "https://lnkd.in/dD9iUi76"
    },
    {
      id: "blueprint-syndicate",
      name: "Blueprint Syndicate",
      category: "exec",
      categoryLabel: "Execution & Startups",
      cost: "Free partner program",
      duration: "Execution-based",
      summary: "Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.",
      details: "Partner directly with the core team to co-create, structure, and launch community projects and initiatives—building hands-on portfolio experience across operations, marketing, and leadership.",
      benefits: [
        "Direct core-team project management experience",
        "Hands-on business model design and idea testing",
        "Visual marketing and operations ownership",
        "Leadership mentorship inside active launches"
      ],
      actionLabel: "Submit Blueprint / Pitch",
      actionUrl: "https://forms.gle/HYiU5XBBmQqhFTzx6"
    },
    {
      id: "startup-group",
      name: "Start-Up Group",
      category: "exec",
      categoryLabel: "Execution & Startups",
      cost: "Free",
      duration: "Weekly check-ins",
      summary: "Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.",
      details: "A collaborative launchpad for early-stage student founders to tackle operational blocks, brainstorm marketing strategies, test MVPs live, and connect with complementary co-founders.",
      benefits: [
        "Weekly accountability check-ins and MVP feedback",
        "Co-founder matchmaking across disciplines",
        "Pitch arenas, startup summits, and funding expos",
        "Testing ground for new ideas with interested builders"
      ],
      actionLabel: "Message on WhatsApp",
      actionUrl: "https://wa.me/918383848516?text=Hi!%20I%27m%20interested%20in%20joining%20the%20InteractUp%20Start-Up%20Group."
    },
    {
      id: "connect-circle",
      name: "Connect Circle",
      category: "community",
      categoryLabel: "Wellness & Global",
      cost: "Free",
      duration: "Bi-weekly",
      summary: "Warm, supportive peer circles where strangers become real friends — helping members beat stress, isolation, and loneliness.",
      details: "Curated batches of 10–12 peers sharing university experiences, life bottlenecks, and weekly wins in a safe, judgment-free virtual circle dedicated to emotional support and genuine friendships.",
      benefits: [
        "Curated peer connects in groups of 10–12",
        "Bi-weekly online wellness catch-ups",
        "Offline city social meetups",
        "Judgment-free support to beat isolation and stress"
      ],
      actionLabel: "Register for Connect Circle",
      actionUrl: "https://forms.gle/EJ5njy2RpcLyCZdo7"
    },
    {
      id: "interactup-social",
      name: "InteractUp Social",
      category: "community",
      categoryLabel: "Wellness & Global",
      cost: "Free impact group",
      duration: "Monthly projects",
      summary: "Grassroots social welfare drives across schools and local communities delivering education support and civic impact.",
      details: "Our grassroots social welfare arm organizing donation drives, education support, youth mental health outreach, and community service led by young changemakers.",
      benefits: [
        "Local volunteer chapters and monthly drives",
        "Grassroots leadership and empathy building",
        "Education support and community service",
        "Certified community welfare badges"
      ],
      actionLabel: "Join via WhatsApp",
      actionUrl: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
    },
    {
      id: "interactup-international",
      name: "InteractUp International",
      category: "community",
      categoryLabel: "Wellness & Global",
      cost: "Free global meets",
      duration: "Monthly summits",
      summary: "Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.",
      details: "Hosts online monthly global meets and cross-university summits so participants across time zones can speak, collaborate, and test ideas internationally. Selected campus chapter students also receive exclusive delegation opportunities.",
      benefits: [
        "Monthly online global meets across time zones",
        "International youth conference dialogue",
        "Cross-border collaboration and idea testing",
        "Delegation opportunities for partner campuses"
      ],
      actionLabel: "Join Global WhatsApp",
      actionUrl: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
    }
  ],

  circleQuiz: {
    questions: [
      {
        id: "profile",
        prompt: "1. Profile",
        options: [
          { value: "student", label: "Undergraduate" },
          { value: "mba-ca", label: "Postgraduate" },
          { value: "founder", label: "Founder" },
          { value: "corporate", label: "Working Professional" },
          { value: "creative", label: "Creative (writer/actor/artist)" }
        ]
      },
      {
        id: "priority",
        prompt: "2. Priority",
        options: [
          { value: "speaking", label: "Speaking and stage fear" },
          { value: "branding", label: "Personal branding" },
          { value: "friendship", label: "Wellness and friends" },
          { value: "casing", label: "Problem-solving and casework" },
          { value: "funding", label: "Startups and funding" }
        ]
      },
      {
        id: "commitment",
        prompt: "3. Commitment",
        options: [
          { value: "weekly", label: "Weekly" },
          { value: "biweekly", label: "Bi-weekly" },
          { value: "casual", label: "Weekends/casual" }
        ]
      }
    ],
    // Maps answers to up to 3 initiative IDs with transparent, specific reasons
    matchReasons: {
      "fluency-sessions": {
        speaking: "Directly targets stage fear with 4-person fluency batches and weekend impromptu rounds.",
        student: "Built for students from every stream to move from hesitation to clear stage presence.",
        casual: "Offers flexible Saturday & Sunday active showcases you can drop into.",
        weekly: "Supports steady weekly rhythm across Mon, Wed, and Fri coaching slots.",
        default: "Gives you live speaking reps and personalized pace and filler-word coaching."
      },
      "core-student-community": {
        speaking: "Pairs national speaking competitions with mock interviews for practical composure.",
        student: "Gives you peer learning, CV preparation, and competition tracks across all disciplines.",
        casual: "Easy entry point to browse competitions and join sessions at your pace.",
        default: "Connects you to the core 6,000+ member speaking and career community."
      },
      "theatre-group": {
        creative: "Tailored for writers, actors, and artists looking for script-reading and expressive stage craft.",
        speaking: "Builds vocal projection and natural storytelling without high-pressure competition.",
        friendship: "Warm, welcoming creative group where beginners practice together.",
        casual: "Runs on relaxed weekend practice rounds.",
        default: "Strengthens presence and expressive communication through creative practice."
      },
      "linkedin-branding": {
        branding: "Dedicated mastermind for profile audits, organic reach, and CV visibility.",
        "mba-ca": "Helps postgraduate candidates turn projects and research into visible credibility.",
        founder: "Builds founder distribution and organic trust before pitching.",
        corporate: "Supports referrals, profile clarity, and career transitions.",
        default: "Turns your weekly learning into consistent professional visibility."
      },
      "mind-nutrients": {
        casing: "Covers AI tools, financial valuation, policy, and business strategy in 10-minute peer briefs.",
        branding: "Gives you sharp, substantive topics worth writing and speaking about.",
        "mba-ca": "Matches analytical rigor with rapid, structured peer teaching.",
        weekly: "Fits members ready for focused weekly preparation and sharing.",
        default: "Accelerates practical hard skills inside tight groups of 6–7 peers."
      },
      "connect-circle": {
        friendship: "Curated circles of 10–12 peers built specifically to beat stress and isolation.",
        biweekly: "Matches your pace with bi-weekly online wellness catch-ups and city meetups.",
        corporate: "Creates a zero-mask space outside transactional networking.",
        student: "Helps you build genuine friendships beyond your campus bubble.",
        default: "Prioritizes real human support alongside community growth."
      },
      "interactup-social": {
        friendship: "Bonds members through grassroots education and local civic drives.",
        biweekly: "Runs on monthly impact projects that fit a flexible schedule.",
        default: "Lets you turn empathy and teamwork into real local impact."
      },
      "startup-group": {
        funding: "Connects early-stage founders with pitch arenas, summits, and funding expos.",
        founder: "Provides weekly accountability check-ins, MVP feedback, and co-founder matching.",
        weekly: "Built around steady weekly founder check-ins.",
        default: "Turns startup ideas into real experiments alongside fellow builders."
      },
      "blueprint-syndicate": {
        founder: "Lets you co-design business models and test new community projects live.",
        casing: "Hands-on project management, operations, and strategy execution.",
        default: "Gives you live ownership experience building real initiatives."
      },
      "live-projects": {
        casing: "Real audits, field surveys, and structured corporate deliverables across Indian cities.",
        default: "Bridges analytical skills with verifiable on-ground execution."
      },
      "interactup-professionals": {
        corporate: "Built for working professionals sharing referrals, meetups, and domain insights.",
        biweekly: "Monthly meetups fit comfortably alongside a full-time work schedule.",
        default: "Connects you with working professionals across Engineering, Law, Finance, and Tech."
      },
      "interactup-international": {
        biweekly: "Monthly online global summits fit a flexible schedule across time zones.",
        default: "Expands your perspective through cross-border youth dialogue."
      }
    }
  },

  speakerBooth: {
    durationSeconds: 30,
    topics: [
      "Why pineapple on pizza is a masterclass in corporate casing strategy",
      "How to explain LinkedIn personal branding to your traditional grandmother",
      "Should standard university degrees be replaced by startup casing chapter matches?",
      "Why making friends at a wellness lounge beats transactional professional networking",
      "How impromptu public speaking conquered my stage fear in less than 3 days",
      "The operations strategy behind running a viral virtual Gen-Z community hub",
      "Why soft skills and emotional wellness are the ultimate modern hard skills",
      "If you had to launch a startup with the peer sitting next to you, what would you co-create?",
      "Why students across every branch should dump transactional card-swapping for authentic wellness chapter circles",
      "How modern theatre and script-reading help builders overcome speaking anxiety"
    ],
    // Exact filler word list from interactup.in
    fillers: [
      "um", "uh", "uhm", "er", "like", "you know", "actually",
      "basically", "literally", "sort of", "kind of", "i mean",
      "so", "right", "you see"
    ]
  },

  liveProjects: [
    {
      id: "mystery-audit",
      status: "Past Live Project · Pan-India",
      cohort: "Pan-India Multidisciplinary Cohort",
      title: "Mystery Audit",
      shortDesc: "Pan-India store, branch & customer experience audits",
      desc: "On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.",
      cities: ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Kolkata", "Tier-2/3 Hubs"]
    },
    {
      id: "fixed-asset-audit",
      status: "Past Live Project · Pan-India",
      cohort: "Pan-India Audit & Operations Taskforce",
      title: "Fixed Asset Audit",
      shortDesc: "Physical asset verification, tagging & location reconciliation",
      desc: "Physical asset verification, asset tagging, serial reconciliation, and branch condition reporting executed across distributed corporate offices, clinics, and retail locations.",
      cities: ["Corporate offices", "Clinics", "Retail locations", "Pan-India"]
    },
    {
      id: "stock-audit",
      status: "Past Live Project · Pan-India",
      cohort: "Trained Pan-India Field Audit Teams",
      title: "Stock Audit",
      shortDesc: "Warehouse & retail physical inventory verification",
      desc: "Physical inventory counting, SKU-level reconciliation, expiry/damage checks, and warehouse verification conducted across regional hubs with disciplined reporting.",
      cities: ["Regional hubs", "Warehouses", "Retail chains"]
    },
    {
      id: "market-research",
      status: "Pan-India Live Project Track",
      cohort: "45+ Campus Research Network",
      title: "Market & Youth Research",
      shortDesc: "Primary field surveys, retail checks & youth consumer insights",
      desc: "Structured primary field surveys, retail shelf-checks, competitor benchmarking, and authentic Gen-Z and campus consumer insights gathered across Tier-1, Tier-2 & Tier-3 cities.",
      cities: ["Tier-1 cities", "Tier-2 hubs", "Tier-3 campuses"]
    },
    {
      id: "campus-activation",
      status: "Pan-India Live Project Track",
      cohort: "National Corporate & Skill Teams",
      title: "Campus Activation",
      shortDesc: "45+ campus outreach, product launches & brand awareness drives",
      desc: "High-trust youth awareness campaigns, campus ambassador sprints, product sampling, and interactive workshops reaching 6,000+ community members across premier Indian colleges.",
      cities: ["45+ partner campuses", "6,000+ community reach"]
    },
    {
      id: "corporate-collaborations",
      status: "Pan-India Live Project Track",
      cohort: "Turnkey Competition Operations",
      title: "Corporate Collaborations",
      shortDesc: "Custom corporate collaborations, case leagues & managed competitions",
      desc: "End-to-end execution of flagship national case challenges, pitch battles, and talent scouting contests—from problem design and campus outreach to industry jury panels.",
      cities: ["National case leagues", "Pitch battles", "Jury panels"]
    }
  ],

  colleges: {
    benefits: [
      {
        num: "01",
        kicker: "Skill & Leadership",
        title: "Campus Competitions",
        desc: "Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline."
      },
      {
        num: "02",
        kicker: "Campus R&D",
        title: "R&D Integration",
        desc: "InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus."
      },
      {
        num: "03",
        kicker: "Campus Impact",
        title: "Campus Live Projects",
        desc: "Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility."
      },
      {
        num: "04",
        kicker: "Career Pathways",
        title: "Campus Internships",
        desc: "Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts."
      },
      {
        num: "05",
        kicker: "Global Delegates",
        title: "International Delegation Exposure",
        desc: "InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities."
      },
      {
        num: "06",
        kicker: "Flagship Immersions",
        title: "Campus Immersion Programs",
        desc: "Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates."
      },
      {
        num: "07",
        kicker: "Disclosed to Partner Colleges",
        title: "Other Evolving Benefits",
        desc: "Many other benefits that come up from time to time, given to and disclosed directly to official partner colleges as new national initiatives, summits, and opportunities roll out."
      }
    ],
    immersion: {
      title: "New Delhi Immersion Program",
      subtitle: "Where academic theory meets real-world execution.",
      ratePerStudentPerDay: 3000,
      minStudents: 20,
      maxStudents: 200,
      minDays: 2,
      maxDays: 7,
      summary:
        "Customizable, multi-day immersion programmes in New Delhi designed for Deans, IQAC, and Placement Cells—combining live market challenges, strategic mind games, and structured behavioural observation.",
      pedagogy: [
        { num: "01", title: "Applied Simulation", desc: "Students navigate ambiguous briefs, live markets, and constrained resources." },
        { num: "02", title: "Facilitated Debrief", desc: "External trainers dissect decision-making, biases, and team dynamics after each round." },
        { num: "03", title: "360° Observation", desc: "Continuous tracking of leadership, composure, and analytical clarity beyond grades." },
        { num: "04", title: "Faculty Insights", desc: "Partner institutions receive a qualitative cohort summary of strengths and growth areas." }
      ],
      highlights: [
        "The Real Delhi Market Challenge with seed capital & live stakeholder negotiation",
        "Workshops & arenas: AdMack, Business Pitch, and The Spotlight Arena",
        "Behavioural tracking scored with InteractUp Credits (fictional programme currency)",
        "Curated Delhi sightseeing, live music evening, and grand finale awards",
        "All-inclusive starting coverage: accommodation, meals, workshops, coordination & materials"
      ]
    }
  },

  streak: {
    levels: [
      { name: "Bronze 2", badge: "Bronze Medal Level 2", tier: "bronze" },
      { name: "Bronze 1", badge: "Bronze Medal Level 1", tier: "bronze" },
      { name: "Silver 2", badge: "Silver Medal Level 2", tier: "silver" },
      { name: "Silver 1", badge: "Silver Medal Level 1", tier: "silver" },
      { name: "Gold 2", badge: "Gold Medal Level 2", tier: "gold" },
      { name: "Gold 1", badge: "Gold Medal Level 1 (Max)", tier: "gold" }
    ],
    milestones: [
      { id: "fluency", label: "Completed weekly Fluency Debate Session" },
      { id: "streak", label: "Unlocked verified Streak Rewards Certificate" },
      { id: "casing", label: "Solved a corporate case study challenge" },
      { id: "wellness", label: "Shared a wellness milestone in Connect Circle" },
      { id: "startup", label: "Pitched a co-created startup idea at Hub" }
    ],
    templates: {
      fluency: (win) =>
        `UNLOCKED: Impromptu Speaking Milestone at InteractUp!\n\nI used to feel stage anxiety when handed a microphone. Today, I made a breakthrough:\n\n"${win}"\n\nWeekly small-group fluency coaching batches with Mrs. Shweta Shukla are transforming my speaking confidence. Only 4 peers per batch means personal attention.\n\nBest of all? The community is 100% free and supportive for students, professionals, and creatives across every academic stream.\n\n#InteractUp #PublicSpeaking #StageFear #Confidence #Leadership`,
      streak: (win) =>
        `SECURED: Streak Rewards Ladder Milestone verified!\n\nConsistency beats talent. I just locked in a verified certificate rank on the InteractUp Streak Rewards ladder:\n\n"${win}"\n\nThe unique part? A loss pauses progress instead of resetting your level, removing the fear of starting over and encouraging constant practice.\n\n#SoftSkills #CareerGrowth #Discipline #PublicSpeaking #InteractUp`,
      casing: (win) =>
        `CASE STUDY CHALLENGE: Solved!\n\nToday, I collaborated in a multidisciplinary team of student builders to solve a casing challenge inside the InteractUp chapter:\n\n"${win}"\n\nNo transactional networking—just mutual upskilling, operations casework, and friendly interdisciplinary problem-solving across engineering, medical, law, management, and creative streams.\n\n#CaseStudy #Leadership #Collaboration #ProblemSolving #InteractUp`,
      wellness: (win) =>
        `STRANGERS BECOME FAMILY: Connect Circle Milestone\n\nWe talk constantly about CVs and career growth, but emotional support is a core life skill. Today inside Connect Circle:\n\n"${win}"\n\nCurated virtual groups of 10–12 peers sharing university bottlenecks, career anxieties, and milestones in a safe, judgment-free circle.\n\n#StudentWellness #SupportCircles #Community #InteractUp`,
      startup: (win) =>
        `PITCH INITIATED: Startup Launchpad check-in\n\nWe tested, iterated, and pitched our early-stage startup framework to fellow builders inside InteractUp Startup Check-ins:\n\n"${win}"\n\nFrom MVP feedback to co-founder matchmaking, we are turning theories into execution inside a 100% free builder launchpad.\n\n#Startup #Entrepreneurship #Builders #Launchpad #InteractUp`
    }
  },

  launchpad: {
    startup: {
      title: "Startup Launchpad",
      summary:
        "Turn theories into real execution. Weekly peer check-ins focused on early feedback, resolving launch roadblocks, and building minimum viable products—zero transactional card-swapping.",
      points: [
        "MVP Testing: Launch a functional, simple mockup of your idea to the community.",
        "Co-Founder Matchmaking: Connect with peers across engineering, medicine, law, design, and business.",
        "Venture Pitching: Share outlines and pitch decks inside safe weekend showcases."
      ],
      formUrl: "https://forms.gle/HYiU5XBBmQqhFTzx6",
      formLabel: "Submit Pitch Deck"
    },
    mindNutrients: {
      title: "Mind Nutrients",
      summary:
        "Weekly peer-learning batches where groups of 6–7 student builders pick complex modern topics (AI workflows, policy & law, healthcare/tech systems, strategy, valuation) to study independently and teach in 10 minutes.",
      points: [
        "Refines rapid thought structuring under strict 10-minute timers.",
        "Accelerates upskilling by teaching others what you learn.",
        "Strictly invite-only batches to preserve high-quality, zero-jealousy sharing."
      ],
      formUrl: "https://forms.gle/HPDf9FKAobU9k91t7",
      formLabel: "Apply for Invite"
    }
  },

  faqs: [
    {
      q: "How can I practice public speaking online for free on InteractUp?",
      a: "Start immediately inside our free 30-Second Speaker Booth for instant estimated speaking feedback, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost."
    },
    {
      q: "Can students and working professionals anywhere in the world join?",
      a: "Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones."
    },
    {
      q: "How does InteractUp help overcome stage fear and speaking anxiety?",
      a: "InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step."
    },
    {
      q: "How can universities or companies partner with InteractUp?",
      a: "Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations, while companies collaborate on national events, youth engagement, market research, and Pan-India live audits."
    }
  ],

  portalLinks: [
    { label: "Member Login", url: "https://interactup.in" },
    { label: "Streak Arena", url: "https://interactup.in" },
    { label: "Certificate Check", url: "https://interactup.in" },
    { label: "Event Gallery", url: "https://interactup.in" },
    { label: "Core Committee", url: "https://interactup.in" }
  ]
};
