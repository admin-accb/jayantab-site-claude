// Conversations: broadcast interviews and recorded dialogues, grouped into series.
// To add a series or a single interview, add an entry to `series` below.
// `playlist` is a YouTube playlist id; `video` (on an episode) is a YouTube video id.

export const conversationsIntro = {
  kicker: 'Dialogues in Assamese and English',
  title: 'Conversations',
  text: 'Recorded conversations on health, institutions, education and public life. Each is introduced with its context, a summary and a note on why it still matters.',
};

export const series = [
  {
    id: 'with-homen-borgohain',
    title: 'With Homen Borgohain',
    titleAs: 'হোমেন বৰগোহাঞিৰ সৈতে মুখামুখি',
    meta: 'News Live · six programmes, 2010–2014 · in Assamese',
    playlist: 'PL5z4G6jtSfBpYnxIAR6hq7IzE8KRaYB99',
    intro: [
      'Homen Borgohain (1932–2021) was one of the defining figures of modern Assamese letters: novelist, essayist, editor and one of Assam’s most influential journalists. In his later years he hosted a conversation programme on News Live, “Homen Borgohainor Xoite Mukhamukhi” (Face to Face with Homen Borgohain).',
      'Between 2010 and 2014 he invited me to his studio for six programmes. The conversations began with hospital infection and patient safety and widened, visit by visit, into the social cost of development, antibiotic resistance, motivation and civic life, health policy, and the education of young Assamese readers. He was a demanding, generous interviewer: curious, sceptical, willing to provoke, and always pressing for what an idea would mean in Assam.',
      'Written versions of all six conversations appear in the “আলাপ-আলোচনা” section of Udweg Aru Anudweg, Volume I, transcribed by Jahnavi Bhuyan and Anamitra Gogoi.',
    ],
    book: { label: 'Udweg Aru Anudweg, Volume I', to: '/books#udweg-aru-anudweg-1' },
    episodes: [
      {
        video: '625DwG-7Z2Q',
        date: 'January 2010',
        title: 'Hospital infection, hand hygiene and clinical governance',
        context: 'The first programme, recorded in the same session as the next and broadcast separately. I had then been working in England for about twelve years as a consultant clinical microbiologist and clinical lecturer at Newcastle University.',
        summary: [
          'How common hospital-acquired infection is, and why patients who are older, immunocompromised or fitted with devices are most at risk.',
          'Hand hygiene as the single most effective safeguard, the WHO “Clean Care is Safer Care” campaign, and why cleanliness depends on awareness more than money.',
          'Clinical waste, the state of Guwahati Medical College Hospital, and the need for an integrated public-health approach beyond hospital walls.',
          'Medical error and how the NHS learned from it: clinical governance, evidence-based medicine, and an honest culture of learning from mistakes.',
          'Over-prescription, pharmaceutical incentives and the role of professional regulation.',
        ],
        relevance: 'Patient safety and infection prevention are now core expectations of any health system; in 2009 they were barely discussed in Assam. Much of the agenda set out here is still unfinished.',
      },
      {
        video: '971Ld7r8r_4',
        date: 'January 2010',
        title: 'The social cost of development',
        titleAs: 'উন্নয়নৰ সামাজিক মূল্য',
        context: 'The second programme from the same studio session. Borgohain asked what the West’s prosperity has cost its people, and whether Assam can take the gains without the losses.',
        summary: [
          'Family breakdown, loneliness, violence and suicide in rich societies, and Gandhi’s “be the change you wish to see”.',
          'Duty to elderly parents, and what India should keep from its own traditions.',
          'Britain’s National Health Service compared with India’s mixed public and private care; how acute and community hospitals divide the work.',
          'Free and open-source software and open-access journals as ways for poorer institutions to reach the world’s knowledge.',
          'Seminars at Gauhati University and the medical college on finding scholarly material online, and why lasting change needs institutional leadership.',
        ],
        relevance: 'The debates about growth and wellbeing, public health systems and open access to knowledge have only grown since 2010.',
      },
      {
        video: 'Ntxoq-f9nx0',
        date: 'October 2010',
        title: 'Antibiotic-resistant bacteria',
        titleAs: 'এন্টিবায়টিক প্ৰতিৰোধী বেক্টেৰীয়া',
        context: 'Recorded weeks after The Lancet Infectious Diseases published the international NDM-1 study I co-authored, which drew a hostile reaction from India’s health ministry.',
        summary: [
          'What “superbugs” are, how NDM-1 makes Gram-negative bacteria resistant to almost every antibiotic, and why few new drugs are coming.',
          'Why the paper was a public-health warning rather than an attack on India, and how scientific claims should be answered with evidence.',
          'Prevention before cure: hand hygiene, alcohol hand rub, simple measures such as paper towels, and hospitals as sources of infection.',
          'Sanitation and disease in Guwahati, and talks given to students at Kamrup Academy and Guwahati Medical College during the visit.',
        ],
        relevance: 'Antimicrobial resistance is now ranked among the greatest threats to global health. This conversation records an early public account of it in Assamese, at the moment the issue broke.',
      },
      {
        video: 'zKjpoPMraIo',
        date: 'December 2013',
        title: 'Five stages of self-actualisation',
        titleAs: 'আত্মোৎকৰ্ষৰ ৫টা পৰ্যায়',
        context: 'A turn from medicine to motivation: what moves people to do good work, and why civic life in Assam falls short.',
        summary: [
          'Maslow’s hierarchy of needs, self-esteem and Aristotle’s “magnanimous man”.',
          'Philanthropy and public duty in Britain and America compared with India.',
          'Civic sense, litter and shared spaces, and whether puja and Bihu committees could lead by example.',
          'Borgohain’s challenge on whether Hinduism encourages withdrawal from worldly service, and my reply that the faith needs reform and that young people’s energy can be turned to creative, civic ends.',
        ],
        relevance: 'Questions of motivation, civic responsibility and public service run through the essays that followed.',
      },
      {
        video: 'n52X6jUvyU8',
        date: 'March 2014',
        title: 'Our health policy is far too medicine-centred',
        titleAs: 'আমাৰ দেশৰ স্বাস্থ্যনীতি খুউব বেছি পৰিমাণে ঔষধকেন্দ্ৰিক',
        context: 'Borgohain argued that India treats health as hospitals and medicines. We explored what a broader policy would look like.',
        summary: [
          'Nutrition, safe drinking water and sanitation as the foundations of health; medicalisation and the influence of the pharmaceutical industry.',
          'Britain’s move towards community care and prevention, “five a day”, lifestyle diseases such as diabetes, and social marketing.',
          'If I were health minister: setting priorities, interventions that trigger a chain reaction, and safe water for communities living with arsenic in groundwater.',
          'Gandhi’s talisman, David Cameron’s “Big Society”, grassroots organisations and bottom-up school committees.',
        ],
        relevance: 'The social determinants of health, safe water and the rise of non-communicable disease are at the centre of health policy today.',
      },
      {
        video: 'gdep7mtf5cw',
        date: 'August 2014',
        title: 'Mental nourishment for young Assamese readers',
        context: 'The sixth conversation, about “Baar Oath” (বাৰ ওঠৰ), the magazine for teenagers I edited from England, then in its sixth issue with 25,000 copies.',
        summary: [
          'The “mental malnutrition” of young people, and why knowledge should be as accessible as health care.',
          'Borgohain on his own teenage magazine, Kishore (1992), and the scarcity of good books for young Assamese readers.',
          'Student-centred rather than teacher-centred learning, deep rather than surface learning, and echoes of the guru tradition.',
          'Knowledge as a whole rather than artificial disciplines; universities’ outreach and social responsibility; training teachers at scale.',
        ],
        relevance: 'These ideas about how young people learn, and what schools and universities owe their communities, continue in later work on education.',
      },
    ],
  },
];
