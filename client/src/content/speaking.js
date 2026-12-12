// Speaking Themes & Talks. Edit this file to change the speaking page.
// Each theme has talks; each talk has a short summary, what the audience takes away,
// who it suits and the formats it works in.

export const speakingIntro = {
  kicker: 'Speaking themes & talks.',
  title: 'Speaking',
  lead: 'I speak to medical colleges, universities, health organisations and civic audiences in the United Kingdom and India. The talks below grow out of my clinical work, my research and my writing. Each can be adapted to the audience, the time available and the language—English or Assamese.',
  approach:
    'I prefer clarity to rhetoric: worked examples, honest uncertainty, and time for questions. The aim is not to hand over conclusions but to leave people with better ways of reaching their own.',
};

export const themes = [
  {
    id: 'evidence',
    label: 'Science, medicine & evidence',
    summary: 'What laboratory results, resistance data and clinical evidence can—and cannot—tell us.',
    talks: [
      {
        title: 'What Does a Positive Test Actually Mean?',
        summary:
          'A test can be technically accurate and still be misread. Using Bayes’ theorem and everyday clinical examples, this talk shows how prevalence, symptoms, timing and the reason for testing change what a result means—and how COVID-19 made that visible to everyone.',
        takeaways: [
          'Why a positive result is evidence, not a diagnosis',
          'Pre-test probability, likelihood ratios and base-rate neglect, without heavy mathematics',
          'How better interpretation reduces overtreatment and unnecessary antibiotics',
        ],
        audiences: ['Medical colleges', 'Clinicians & residents', 'Laboratory professionals', 'Public health teams'],
        formats: ['Lecture', 'Interactive seminar', 'Workshop'],
      },
      {
        title: 'Living with Antimicrobial Resistance',
        summary:
          'From MRSA and ESBL-producing organisms to carbapenem resistance and NDM-1—whose emergence I helped describe in The Lancet Infectious Diseases in 2010—resistance is shaped by the pressures we create. This talk looks beyond individual “superbugs” to prescribing behaviour, microbial ecology and the systems that sustain resistance, drawing on two decades of stewardship work in NHS and Irish hospitals.',
        takeaways: [
          'Resistance as an ecological consequence, not only a laboratory finding',
          'What antimicrobial stewardship really means in practice',
          'Where hospitals, prescribers and policy-makers can make a difference',
        ],
        audiences: ['Hospitals & health boards', 'Medical & pharmacy audiences', 'Public health authorities'],
        formats: ['Keynote', 'Lecture', 'Panel'],
      },
      {
        title: 'C. difficile Is an Antibiotic Problem, Not an Outbreak Problem',
        summary:
          'Hospitals often treat Clostridioides difficile as a question of transmission and cleaning. Genomic epidemiology tells a different story: many cases are not linked by recent transmission at all. Drawing on fluoroquinolone-restriction studies and recent cgMLST work, this talk shows why stewardship and the gut microbiome sit at the centre of prevention.',
        takeaways: [
          'What genomics reveals about apparent outbreaks',
          'How antibiotic restriction changed C. difficile rates in practice',
          'Diagnostic stewardship: testing the right patients in the right way',
        ],
        audiences: ['Infection prevention teams', 'Hospital clinicians & managers', 'Microbiology & pharmacy audiences'],
        formats: ['Lecture', 'Seminar', 'Grand round'],
      },
    ],
  },
  {
    id: 'institutions',
    label: 'Institutions & decisions',
    summary: 'Why reasonable steps add up to unexpected outcomes, and how to decide when evidence is incomplete.',
    talks: [
      {
        title: 'Why Good Intentions Produce Unexpected Consequences',
        summary:
          'A laboratory result influences a clinician; treatment alters microbial ecology; policies change behaviour; screening creates categories that administrations then act on. Each step may be sensible alone. Drawing on my years as a Director of Infection Prevention and Control and as a lead consultant during COVID-19, this talk uses infection as a case study in how organisations produce outcomes nobody intended.',
        takeaways: [
          'Thinking in systems rather than blaming individual events',
          'How categories and targets can obscure what they were meant to clarify',
          'Questions leaders can ask before an intervention, not only after',
        ],
        audiences: ['Health service leaders', 'Boards & senior teams', 'Policy audiences', 'Management education'],
        formats: ['Keynote', 'Leadership seminar'],
      },
      {
        title: 'Deciding When the Evidence Is Incomplete',
        summary:
          'During the pandemic, decisions had to be made before the evidence was in. Drawing on clinical microbiology in Britain and India, this talk examines how individuals and institutions act under uncertainty—and how certainty can quietly outrun the evidence behind it.',
        takeaways: [
          'Distinguishing what is observed, what is inferred and what is proven',
          'Communicating uncertainty honestly without paralysis',
          'Lessons from COVID-19 that apply well beyond it',
        ],
        audiences: ['Clinicians & managers', 'Public bodies', 'Universities', 'General audiences'],
        formats: ['Keynote', 'Lecture', 'Panel'],
      },
    ],
  },
  {
    id: 'learning',
    label: 'Curiosity, learning & AI',
    summary: 'Human intelligence, judgement and lifelong curiosity in an age of intelligent machines.',
    talks: [
      {
        title: 'Still Underestimating the Human Mind',
        summary:
          'Machines can now analyse arguments, translate languages and write fluent prose. What, then, remains distinctively human? This talk explores intelligence, understanding and judgement in the age of AI, and why the difference between information, knowledge and wisdom matters more than ever.',
        takeaways: [
          'What AI does well—and what it does not replace',
          'Why judgement, curiosity and breadth are becoming more valuable',
          'Using powerful tools without surrendering independent thought',
        ],
        audiences: ['Universities & colleges', 'Students & young professionals', 'Educators', 'General audiences'],
        formats: ['Keynote', 'Interactive seminar'],
      },
      {
        title: 'Curiosity as a Lifelong Discipline',
        summary:
          'From learning DOS as a medical student to publishing an open-source magazine for Northeast India, my own experiments taught me that technology removes technical barriers but cannot create community, trust or commitment. A talk for students and early-career audiences on curiosity, breadth and learning beyond the syllabus.',
        takeaways: [
          'Following questions across disciplines',
          'Why technology is easier than society',
          'Learning from ventures that did not succeed',
        ],
        audiences: ['Students', 'Universities & schools', 'Youth forums'],
        formats: ['Keynote', 'Interactive session'],
      },
    ],
  },
  {
    id: 'civic',
    label: 'Civic life, Assam & culture',
    summary: 'Citizen-built institutions, the history of Assam, and translation as a conversation between worlds.',
    talks: [
      {
        title: 'The Civic Imagination: Institutions Citizens Can Own',
        summary:
          'Drawing on my experience as founding Vice-Chairman and now Chairman of the Assam Healthcare Co-operative Society—a citizen-driven, non-profit healthcare cooperative—this talk considers how ordinary people can build institutions that serve them, and why sustaining an institution is harder than starting one.',
        takeaways: [
          'What cooperative ownership can offer healthcare',
          'Moving from good ideas to durable institutions',
          'The role of diaspora and community in regional development',
        ],
        audiences: ['NGOs & foundations', 'Cooperatives', 'Civic forums', 'Diaspora organisations'],
        formats: ['Keynote', 'Panel', 'Workshop'],
      },
      {
        title: 'Assam as a Historical Process',
        summary:
          'Assam is often described through large inherited narratives. Drawing on my forthcoming history, this talk treats Assam not as a fixed identity but as a place shaped by geography, movement and exchange—and asks why interpretations of the past matter so much in the present.',
        takeaways: [
          'How categories from one period are projected onto another',
          'The Brahmaputra valley as a corridor, not a container',
          'Reading history with evidence rather than allegiance',
        ],
        audiences: ['Universities', 'Literary & cultural societies', 'Assamese and diaspora audiences'],
        formats: ['Lecture', 'Panel', 'Talk in Assamese or English'],
      },
      {
        title: 'Translation as a Conversation Between Worlds',
        summary:
          'Why translate Hesse’s Siddhartha, Swift’s Gulliver’s Travels and Northup’s Twelve Years a Slave into Assamese? A talk on freedom, dignity, illusion and power across three very different books—and on what a translator brings from a later world.',
        takeaways: [
          'What links three books from different centuries',
          'Translation as interpretation, not only transfer',
          'The Assamese language as a vantage point on world literature',
        ],
        audiences: ['Literary festivals', 'Universities', 'Book clubs & libraries'],
        formats: ['Talk', 'Conversation', 'Reading'],
      },
    ],
  },
];

// Only list talks that can be documented. Add new ones at the top.
export const pastTalks = [
  {
    date: 'April 2026',
    title: 'Fall of an Epidemic: Genomic Decay and Fitness Loss in EMRSA-15',
    host: 'ESCMID Global 2026, Munich',
    audience: 'International scientific congress (presentation)',
    url: '',
  },
  {
    date: '2025',
    title: 'Epidemiology of C. difficile Infection in Letterkenny University Hospital, Ireland',
    host: 'ASM Microbe 2025, Los Angeles',
    audience: 'International scientific meeting (presentation)',
    url: '',
  },
  {
    date: '4 February 2025',
    title: 'Bayes’ Theorem – Interpreting Diagnostic Tests',
    host: 'Nalbari Medical College & Hospital, Assam',
    audience: 'Faculty and residents',
    url: 'https://nalbarimch.assam.gov.in/events/scientific-talk-bayes-theorem-interpreting-diagnostic-test',
  },
  {
    date: 'March 2024',
    title: 'Curiosity, Life Skills and Career Horizons',
    host: 'Assam Don Bosco University, Guwahati',
    audience: 'Students and faculty',
    url: '',
  },
  {
    date: '2011',
    title: 'Interrupted Time-Series Analysis of Infection Control Interventions to Reduce MRSA Bacteraemia',
    host: 'ICAAC 2011, Chicago',
    audience: 'Oral presentation',
    url: '',
  },
];

export const formats = [
  { title: 'Keynote or lecture', text: '30–60 minutes plus questions, for conferences, college lectures and annual events.' },
  { title: 'Seminar or workshop', text: 'Interactive sessions with worked examples—for example on interpreting diagnostic tests.' },
  { title: 'Panel or conversation', text: 'As a panellist or in conversation, on medicine, institutions, society or literature.' },
  { title: 'Online', text: 'Talks can be given online for audiences anywhere; in person in the UK and in Assam.' },
];

// For programme notes and introductions. Keep this factual.
export const organiserBio =
  'Dr Jayanta B. Sarma (MBBS, MSc, PhD, FRCPath, FHEA) is a senior consultant medical microbiologist with more than two decades of consultant experience in the NHS in England and the HSE in Ireland, and Visiting Faculty in Microbiology at the All India Institute of Medical Sciences, Guwahati. He co-authored the 2010 Lancet Infectious Diseases study describing the emergence of the NDM-1 resistance mechanism, and his work on antimicrobial resistance, stewardship, infection prevention and C. difficile has been cited more than 5,400 times. He has served as a Director of Infection Prevention and Control, led a hospital microbiology service through COVID-19, and was a Training Programme Director and Joint Head of the School of Laboratory Medicine in the North East of England. In Assam he was founding Vice-Chairman and is now Chairman of the Assam Healthcare Co-operative Society, a citizen-driven, non-profit healthcare cooperative, and he is a trustee of ACCB, a UK charity for Northeast India. He writes in English and Assamese, with books of essays, three literary translations, and a Substack.';
