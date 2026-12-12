// Home-page text, links and images. Edit this file to change what the home page says.
// The long inner pages are Markdown files in ./pages/ (research.md, writing.md, still-curious.md).

// IMAGES: these currently load from the WordPress site. Before WordPress is switched off,
// copy the files from wp-content/uploads into client/public/images/ and change IMG to '/images'.
const IMG = 'https://jayantab.sarma.uk/wp-content/uploads';

export const site = {
  name: 'Dr Jayanta Biswa Sarma',
  logo: `${IMG}/2026/08/cropped-ChatGPT-Image-Aug-21-2026-11_24_05-AM-300x61.png`,
  linkedin: 'https://www.linkedin.com/in/jayanta-b-sarma-aa49bb284/',
  facebook: 'https://www.facebook.com/jayanta.b.sarma',
  substack: 'https://jayantabsarma.substack.com/',
  indiaTodayNE: 'https://www.indiatodayne.in/author/dr-jayanta-biswa-sarma',
};

export const nav = [
  { to: '/#about', label: 'About' },
  { to: '/#research', label: 'Research' },
  { to: '/#writing', label: 'Writing' },
  { to: '/#projects', label: 'Projects' },
  { to: '/speaking', label: 'Speaking' },
  { to: '/#contact', label: 'Contact' },
  { to: '/still-curious', label: 'Curiosity' },
];

export const hero = {
  heading: 'A Quiet Space for Reflection, Public Life, and Civic Renewal.',
  bio: 'My professional life began in medicine and scientific research, where claims are expected to stand up to evidence rather than allegiance. I try to bring the same discipline to writing about institutions, society and public life, recognising that complete neutrality is impossible, while making one’s assumptions visible and remaining willing to revise them.',
  signature: '— Dr Jayanta Biswa Sarma',
  roles: 'Physician · Medical Microbiologist · Writer',
  published: 'Published academically as Jayanta B. Sarma and J. B. Sarma',
  publishedAssamese: '(অসমীয়াত ড° জয়ন্ত বিশ্ব শৰ্মা)',
  portrait: '/images/jbs.png',
};

// Facts shown under the introduction (from the CV, November 2026). Update the citation count occasionally.
export const glance = [
  { figure: '20+ years', text: 'as a consultant medical microbiologist in the NHS (England) and the HSE (Ireland)' },
  { figure: 'NDM-1', text: 'Co-author of the 2010 Lancet Infectious Diseases study that described the emergence of NDM-1 resistance' },
  { figure: '5,400+', text: 'citations of my research on Google Scholar (h-index 14, November 2026)' },
  { figure: 'AIIMS', text: 'Visiting Faculty in Microbiology, All India Institute of Medical Sciences, Guwahati' },
];

export const credentials = 'MBBS · MSc · MSc (Genomics) · PhD · FRCPath · FHEA · DipHIC · DipMedEd';

export const research = {
  kicker: 'Clinical questions, wider systems.',
  title: 'Research',
  intro: [
    'My research has grown from the practical problems of clinical microbiology: infection, antimicrobial resistance, diagnostics, hospital transmission and the interpretation of laboratory evidence.',
    'Much of it has been collaborative and applied, shaped by questions arising in real healthcare settings. Over time, those questions have led me increasingly toward the wider systems around infection—how organisms circulate, how antibiotics alter microbial ecology, and how evidence becomes clinical practice.',
  ],
  areas: [
    {
      title: 'Antimicrobial Resistance',
      text: 'Antimicrobial resistance has been a recurring theme throughout my work, from MRSA and ESBL-producing organisms to carbapenem resistance and NDM-1. My interest extends beyond individual resistant organisms to the selective pressures that produce them: antibiotic use, prescribing behaviour, microbial ecology and the consequences of antimicrobial exposure.',
      themes: 'AMR · MRSA · ESBL · NDM-1 · antimicrobial stewardship',
    },
    {
      title: 'Infection & Transmission',
      text: 'Hospital infection is rarely explained by a single organism, route or failure. My work has examined colonisation, transmission, infection prevention and the epidemiology of healthcare-associated infection, with an emphasis on understanding how patients, organisms, treatment and the hospital environment interact.',
      themes: 'Healthcare-Associated Infection · Infection Prevention · Transmission · Colonisation · Epidemiology',
    },
    {
      title: 'Diagnostics & Clinical Evidence',
      text: 'A laboratory result is not the same thing as a diagnosis. A continuing strand of my work concerns how microbiological evidence should be interpreted in its clinical and epidemiological context, particularly where detection, colonisation, persistence or low-prevalence testing can make apparently simple results difficult to interpret.',
      themes: 'Diagnostic Interpretation · Laboratory Evidence · Screening · Clinical Microbiology · Uncertainty',
    },
    {
      title: 'Genomics, Ecology & Systems',
      text: 'More recently, my interests have moved towards genomic epidemiology and the wider ecology of infection. This includes using genomic tools to understand transmission, while also asking broader questions about how antibiotics reshape microbial populations, how organisms coexist and compete, and why infection is often better understood as a system than as an isolated event.',
      themes: 'Genomic Epidemiology · Microbial Ecology · C. difficile · Population Dynamics · Systems Thinking',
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

export const writing = {
  kicker: 'Writing across languages & ideas.',
  title: 'Writing',
  intro:
    'I began writing in Assamese and continue to write in both Assamese and English. The subjects have widened over time—medicine, institutions, technology, philosophy, history, and public life—but the impulse remains the same: to follow a question far enough to see where the simple explanation begins to fail. Some of this work takes the form of books and translations. Increasingly, I also write essays for a wider readership.',
  channels: [
    {
      title: 'Essays',
      text: 'Long-form essays on society, philosophy, technology, medicine and contemporary life.',
      link: { label: 'Read on Substack', url: 'https://jayantabsarma.substack.com/' },
    },
    {
      title: 'Commentary',
      text: 'Columns examining institutions, politics, public reasoning and the changing Northeast.',
      link: { label: 'Read on India Today NE', url: 'https://www.indiatodayne.in/author/dr-jayanta-biswa-sarma' },
    },
  ],
};

// Book covers shown in the scrolling strip. `url` is where a cover links to.
// TODO: the current links point to WordPress pages — swap in KDP / shop links when ready.
export const books = [
  { title: 'Siddhartha', cover: `${IMG}/2026/08/Sidhartha.jpeg`, url: 'https://jayantab.sarma.uk/siddhartha-an-indian-tale/' },
  { title: "Gulliver's Travels", cover: `${IMG}/2026/08/Gullivers.jpeg`, url: 'https://jayantab.sarma.uk/gullivers-travels/' },
  { title: 'Englandar Chitthi', cover: `${IMG}/2026/08/9781908368188-764x1024.jpeg`, url: 'https://jayantab.sarma.uk/englandar-chitthi/' },
  { title: 'Udweg Aru Anudweg, Vol. II', cover: `${IMG}/2026/08/9781908368171-695x1024.jpg`, url: 'https://jayantab.sarma.uk/udweg-aru-anudweg-volume-ii/' },
  { title: 'Udweg Aru Anudweg, Vol. I', cover: `${IMG}/2026/08/9781908368164-698x1024.jpg`, url: 'https://jayantab.sarma.uk/udweg-aru-anudweg-volume-i/' },
  { title: 'Udweg Aru Anudweg, Vol. III', cover: 'https://sarma.uk/wp-content/uploads/2026/08/9781908368157-698x1024.jpg', url: 'https://sarma.uk/udweg-aru-anudweg-volume-iii/' },
  { title: 'Twelve Years a Slave', cover: `${IMG}/2026/08/12-years.jpeg`, url: '' },
];

// New and forthcoming books (no covers yet). Add `url` when a book is available to buy.
export const newBooks = [
  { title: 'Beyond the Positive Test', note: 'COVID-19, laboratory evidence and what a positive test actually meant', url: '' },
  { title: 'Still Underestimating the Human Mind', note: 'Human intelligence in the age of AI', url: '' },
  { title: 'Still Curious', note: 'An archival biography of curiosity, experiments and consequence', url: '/still-curious' },
  { title: 'Assam: History and Heritage', note: 'From antiquity to colonial modernity', url: '' },
  { title: 'Burhi Aair Sadhu — Grandmother’s Tales', note: 'Lakshminath Bezbarooa’s classic, illustrated English translation', url: '' },
];

// Project descriptions. Please check each against your own records before publishing.
export const projects = {
  kicker: 'Civic & institutional work.',
  title: 'Projects',
  intro: 'Much of my engagement with Assam has taken place through healthcare, education, and community initiatives rather than commentary alone.',
  items: [
    {
      title: 'Assam Healthcare',
      tag: 'Cooperative medicine',
      text: 'The Assam Healthcare Co-operative Society, a citizen-driven, non-profit healthcare cooperative, of which I was founding Vice-Chairman and am now Chairman. It offers members affordable healthcare through partner hospitals, health camps and information.',
      url: 'https://assamhealthcare.coop/',
    },
    {
      title: 'NECEF',
      tag: 'Youth & education',
      text: 'Northeast Child Education Foundation and allied mentoring work, encouraging curiosity, life skills and wider horizons among students in Northeast India.',
      url: '',
    },
    {
      title: 'Shikhsa Sansad',
      tag: 'Learning & reasoning',
      text: 'Conversations on education beyond rote learning: critical thinking, reasoning with evidence and the habits of independent thought.',
      url: '',
    },
    {
      title: 'Community Capacity',
      tag: 'UK charity',
      text: 'Trustee of the Alliance for Community Capacity Building in Northeast India (ACCB), a UK registered charity, and its publishing arm, ACCB Publishing.',
      url: 'https://accb.org.uk/',
    },
  ],
};

export const contact = {
  kicker: 'Continue the conversation.',
  title: 'Contact',
  text: [
    'For enquiries about my writing, research, speaking, or civic initiatives—or to explore a collaboration—please get in touch.',
    'I read messages personally and will respond when I can.',
  ],
};

export const pages = {
  research: { kicker: 'Clinical questions, wider systems.', title: 'Research' },
  writing: { kicker: 'Writing across languages & ideas.', title: 'Things I Have Found Worth Looking At' },
  stillCurious: {
    kicker: 'Curiosity, work and consequence.',
    title: 'Still Curious',
    subtitle: 'A personal archive of curiosity, experiments, failures, persistence—and learning to let go of the result',
  },
};
