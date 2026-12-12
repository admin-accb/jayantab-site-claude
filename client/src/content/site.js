// All site text lives here. Edit this file to change what the site says —
// no component code needs to change.
//
// NOTE: The text below is a first draft based on the current WordPress site.
// Replace it with your own exact wording where it matters.

export const person = {
  name: 'Dr Jayanta Biswa Sarma',
  roles: 'Physician · Medical microbiologist · Writer',
  alsoAs: 'Also published as Jayanta B. Sarma and J. B. Sarma',
  tagline: 'A quiet space for reflection, public life and civic renewal.',
  bio: [
    'Trained in medicine and research, I try to bring the same standards of evidence to writing about institutions and public life.',
    'Complete neutrality is impossible, so I aim instead to make my assumptions visible — and to revise them when the evidence asks me to.',
  ],
  photo: '/images/jbs.png', // copy your headshot into client/public/images/
};

export const social = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jayanta-b-sarma-aa49bb284/' },
  { label: 'Facebook', url: 'https://www.facebook.com/jayanta.b.sarma' },
  { label: 'Substack', url: 'https://jayantabsarma.substack.com/' },
  // { label: 'X', url: 'https://x.com/your-handle' },
];

export const researchSummary = {
  kicker: 'Research',
  title: 'Clinical questions, wider systems',
  items: [
    {
      title: 'Antimicrobial resistance',
      text: 'MRSA, ESBL-producing organisms, carbapenem resistance and NDM-1 — and the selective pressures, including antibiotic use, that drive them.',
    },
    {
      title: 'Infection & transmission',
      text: 'Colonisation, transmission, infection prevention and healthcare-associated infection.',
    },
    {
      title: 'Diagnostics & clinical evidence',
      text: 'How a microbiological result should be interpreted in its clinical context.',
    },
    {
      title: 'Genomics, ecology & systems',
      text: 'Genomic epidemiology and microbial ecology to understand infection as a system, including C. difficile.',
    },
  ],
};

export const researchPage = {
  intro:
    'Antimicrobial stewardship is not only about using fewer antibiotics; it is about understanding what antibiotic use does biologically — to patients, to microbial communities and to institutions.',
  sections: [
    {
      title: 'Infection, colonisation and transmission',
      text: 'Healthcare-associated infection, screening, colonisation, infection prevention and the investigation of suspected transmission in hospitals. The presence of an organism does not prove disease, and similar isolates do not prove transmission.',
      themes: ['Healthcare-associated infection', 'Infection prevention', 'Colonisation', 'Screening', 'Transmission', 'Epidemiology'],
    },
    {
      title: 'Diagnostics and the meaning of a result',
      text: 'A test can be technically accurate and still be misread clinically. What a positive result means depends on prevalence, symptoms, timing and why the test was done — something COVID-19 made visible, but which applies across diagnostic medicine.',
      themes: ['Diagnostic interpretation', 'Clinical microbiology', 'Laboratory evidence', 'Uncertainty', 'Detection versus disease'],
    },
    {
      title: 'Genomic epidemiology',
      text: 'Recent work uses whole-genome sequencing to investigate Clostridioides difficile infection. Cases in the same hospital at similar times are not necessarily linked by recent transmission — which changes the causal picture.',
      themes: ['Whole-genome sequencing', 'C. difficile', 'Transmission analysis', 'Molecular epidemiology'],
    },
    {
      title: 'Microbial ecology and antibiotic pressure',
      text: 'Infection is partly an ecological problem. Antibiotics reshape microbial communities, which matters especially for C. difficile. How many “infection-control problems” are really downstream effects of antimicrobial ecology?',
      themes: ['Microbial ecology', 'Antibiotic pressure', 'Dysbiosis', 'Ecological selection'],
    },
    {
      title: 'Systems thinking in clinical microbiology',
      text: 'Organisms, patients, clinicians, laboratories and institutions interact. Each step — result, treatment, ecology, policy, screening category — may be reasonable alone and still produce unexpected effects together. Infection is both biological and organisational.',
      themes: [],
    },
  ],
  profiles: [
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=ufPOxjEAAAAJ&hl=en' },
    { label: 'ORCID', url: 'https://orcid.org/0000-0001-9644-4842' },
    { label: 'ResearchGate', url: 'https://www.researchgate.net/profile/Jayanta-Sarma-2' },
    {
      label: 'PubMed',
      url: 'https://pubmed.ncbi.nlm.nih.gov/?term=((Jayanta%20B%20Sarma%5BAuthor%5D)%20OR%20(JB%20Sarma%5BAuthor%5D))%20OR%20(Jayanta%20Biswa%20Sarma%5BAuthor%5D)',
    },
  ],
};

export const writingChannels = [
  {
    title: 'Essays',
    text: 'Long-form essays on society, philosophy, technology, medicine and contemporary life.',
    link: { label: 'Read on Substack', url: 'https://jayantabsarma.substack.com/' },
  },
  {
    title: 'Commentary',
    text: 'Columns on institutions, politics and the Northeast.',
    link: { label: 'Read on India Today NE', url: 'https://www.indiatodayne.in/' }, // TODO: link to your author page
  },
];

// type: 'essays' | 'translation' | 'forthcoming'
export const books = [
  { title: 'Udweg Aru Anudweg, Vol. I', native: 'উদ্বেগ আৰু অনুদ্বেগ', type: 'essays', note: 'Assamese essays, 2012–2017', url: '' },
  { title: 'Udweg Aru Anudweg, Vol. II', native: 'উদ্বেগ আৰু অনুদ্বেগ', type: 'essays', note: 'Assamese essays, 2018–2025', url: '' },
  { title: 'Udweg Aru Anudweg, Vol. III', native: 'উদ্বেগ আৰু অনুদ্বেগ', type: 'essays', note: 'Essays on COVID-19', url: '' },
  { title: 'Englandar Chitthi', native: 'ইংলেণ্ডৰ চিঠি', type: 'essays', note: 'Letters from England — Britain seen alongside Assam and India', url: '' },
  { title: 'Siddhartha', native: 'সিদ্ধাৰ্থ', type: 'translation', note: 'Hermann Hesse, translated into Assamese', url: '' },
  { title: "Gulliver's Travels", native: 'গালিভাৰ্চ ট্ৰেভেল্চ', type: 'translation', note: 'Jonathan Swift, translated into Assamese', url: '' },
  { title: 'Twelve Years a Slave', native: 'বাৰ বছৰ এজন দাস', type: 'translation', note: 'Solomon Northup, translated into Assamese', url: '' },
  { title: 'Beyond the Positive Test', type: 'forthcoming', note: 'COVID-19 and what a positive test actually meant', url: '' },
  { title: 'Assam: History and Heritage', type: 'forthcoming', note: 'Assam as a historical process, not a fixed identity', url: '' },
];

export const writingPage = {
  title: 'Things I have found worth looking at',
  intro: [
    'These books grew out of medicine, Assam, literature, history, philosophy and living between societies.',
    'A recurring interest runs through them: the gap between what seems true and what can reasonably be said to be true.',
  ],
  closing: 'Taken together, they are records of an ongoing curiosity.',
};

// TODO: replace these one-line descriptions with your own.
export const projects = {
  kicker: 'Projects',
  title: 'Civic & institutional work',
  items: [
    { title: 'Assam Healthcare', text: 'Short description of the Assam Healthcare cooperative and your role.', url: '' },
    { title: 'NECEF', text: 'Short description of NECEF.', url: '' },
    { title: 'Shiksha Sansad', text: 'Short description of Shiksha Sansad.', url: '' },
    { title: 'Community capacity', text: 'Work with ACCB on community capacity building in Northeast India.', url: 'https://accb.org.uk/' },
  ],
};

export const stillCurious = {
  title: 'Still Curious',
  intro:
    'A personal archive of curiosity, experiments and failures — and of learning to let go of outcomes.',
  chapters: [
    { title: 'Early curiosity', text: 'An interest in artificial intelligence on leaving school, and visits to a computing college in Assam as a medical student.' },
    { title: 'Manchester', text: 'Shared university computer clusters during the MSc — and an idea of shared technological capability.' },
    { title: 'Newcastle', text: 'A Fujitsu desktop, a dial-up line, and the first Assamese websites: Purbabharati.org and AssamChronicle.com.' },
    { title: 'Open-Source Northeast', text: 'A magazine published through Prag Foundation from 2007, on open-source software and the move from an information society to a knowledge society.' },
    { title: 'Open Institute', text: 'A 2014 attempt to bring ECDL digital-literacy certification to Assam, which did not take hold.' },
  ],
  lesson:
    'Technology can remove technical barriers, but community, trust and commitment have to be built by people — and outcomes are never fully in our control.',
  archive: [
    { label: 'Jilikani (1982)', url: 'https://sarma.uk/wp-content/uploads/2026/08/Jilikani-1982.pdf' },
    { label: 'Open-Source Northeast, Issue 1', url: 'https://sarma.uk/wp-content/uploads/2026/08/OSNE-Issue-1.pdf' },
    { label: 'Open-Source Northeast, Issue 2', url: 'https://jayantab.sarma.uk/wp-content/uploads/2026/08/OSNE-Issue-2.pdf' },
    { label: 'Open-Source Northeast, Issues 3–4', url: 'https://sarma.uk/wp-content/uploads/2026/08/OSNE-Issue-3-4.pdf' },
  ],
};
