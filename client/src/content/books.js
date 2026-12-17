// Book catalogue, shown on /books and in the strip on the home page.
//
// Covers: put a JPG in client/public/images/books/ named after the book's id
// (for example images/books/still-curious.jpg). The site uses that file when it
// exists. Otherwise it uses `coverFallback` (if given), and failing that it
// draws a simple text cover so the page never shows a broken image.
//
// stores: one entry per shop. Add more (Amazon.in, Amazon.com, Apple Books…)
// in the same form when needed.

const WP = 'https://jayantab.sarma.uk/wp-content/uploads';
// Kindle editions use the same ASIN on every Amazon store.
// Amazon.in stops selling Kindle e-books after 26 February 2027, so its button
// disappears automatically from 27 February 2027 (see `until`).
const amazon = (asin) => [
  { label: 'Kindle · Amazon.co.uk', url: `https://www.amazon.co.uk/dp/${asin}` },
  { label: 'Kindle · Amazon.com', url: `https://www.amazon.com/dp/${asin}` },
  { label: 'Kindle · Amazon.in', url: `https://www.amazon.in/dp/${asin}`, until: '2027-02-27' },
];
const play = (isbn) => ({ label: 'Google Play Books', url: `https://play.google.com/store/search?q=${isbn}&c=books` });

export const booksIntro = {
  kicker: 'ACCB Publishing',
  title: 'Books',
  text: 'Books in English and Assamese: original work, edited histories and translations in both directions, bringing world literature to Assamese readers and Assamese literature to a wider readership. All are published by ACCB Publishing, an independent publishing initiative based in the United Kingdom.',
  publisher: { label: 'ACCB Publishing', url: 'https://publishing.accb.org.uk/' },
};

// Shown above the English books. Review after 27 February 2027.
export const indiaNote = {
  title: 'Readers in India',
  text: [
    'Amazon is closing the Kindle Store on Amazon.in. Kindle e-books can be bought there until 26 February 2027; from 27 February 2027, readers in India buy Kindle e-books on Amazon.com instead, which is already possible now.',
    'Use the Amazon.com button. The book arrives in your usual Kindle app or device, and books you have already bought stay in your library. UPI is not accepted on Amazon.com, so you will need a card that works for online payments abroad.',
    'Burhi Aair Sadhu and all the Assamese titles are also on Google Play Books, which accepts Indian payment methods.',
  ],
};

export const bookGroups = [
  { id: 'english', title: 'In English' },
  { id: 'assamese', title: 'Original Assamese writings', lang: 'as' },
  { id: 'translations', title: 'World literature in Assamese translation', lang: 'as' },
];

export const catalogue = [
  // ---------------- English ----------------
  {
    id: 'still-curious',
    group: 'english',
    title: 'Still Curious',
    subtitle: 'A Life Between Evidence, Action and Inquiry',
    brief: 'An archival biography of a life of professional engagement, civic action and intellectual curiosity, drawing on documentary records, correspondence and accumulated reflections.',
    stores: [...amazon('B0HWL7C3DL')],
    more: { label: 'Explore the archive', url: '/still-curious' },
  },
  {
    id: 'still-underestimating-the-human-mind',
    group: 'english',
    title: 'Still Underestimating the Human Mind',
    subtitle: 'Human Intelligence in the Age of AI',
    brief: 'Human intelligence, consciousness and knowledge, and the arrival of artificial intelligence, with today’s technology brought into conversation with philosophical inquiry.',
    stores: [...amazon('B0HTKGKSFB')],
  },
  {
    id: 'assam-history-and-heritage',
    group: 'english',
    title: 'Assam: History and Heritage',
    subtitle: 'From Antiquity to Colonial Modernity',
    brief: 'Assam’s historical evolution, cultural inheritance and civilisational heritage, from antiquity to the colonial era.',
    stores: [...amazon('B0HW4ZD2YJ')],
  },
  {
    id: 'beyond-the-positive-test',
    group: 'english',
    title: 'Beyond the Positive Test',
    subtitle: 'A Microbiologist’s Journey Through COVID-19, Uncertainty and Clinical Judgement',
    brief: 'A microbiologist’s reflection on diagnostic evidence, uncertainty and clinical judgement during the pandemic, drawing on work in England’s NHS and reflections on Assam.',
    stores: [...amazon('B0HW4Z3Y81')],
  },
  {
    id: 'burhi-aair-sadhu',
    group: 'english',
    title: 'Burhi Aair Sadhu',
    subtitle: 'Grandmother’s Tales',
    credit: 'Lakshminath Bezbarua · translated by Dhritiman B. Sarma',
    brief: 'An illustrated English translation of Bezbarua’s celebrated collection of Assamese folktales, taking a classic of Assamese literature to an international readership.',
    stores: [...amazon('B0HTK82D65'), play('9781908368690')],
  },

  // ---------------- Original Assamese writings ----------------
  {
    id: 'englander-chitthi',
    group: 'assamese',
    title: 'ইংলেণ্ডৰ চিঠি',
    subtitle: 'Englander Chitthi: A Decade in Letters',
    brief: 'A decade of letters and reflections written from England.',
    stores: [play('9781908368652')],
    coverFallback: `${WP}/2026/08/9781908368188-764x1024.jpeg`,
  },
  {
    id: 'udweg-aru-anudweg-1',
    group: 'assamese',
    title: 'উদ্বেগ আৰু অনুদ্বেগ',
    subtitle: 'Udweg Aru Anudweg, Volume I',
    brief: 'Essays and observations on society, institutions and contemporary life, 2012–2017.',
    stores: [play('9781908368461')],
    coverFallback: `${WP}/2026/08/9781908368164-698x1024.jpg`,
  },
  {
    id: 'udweg-aru-anudweg-2',
    group: 'assamese',
    title: 'উদ্বেগ আৰু অনুদ্বেগ',
    subtitle: 'Udweg Aru Anudweg, Volume II',
    brief: 'Essays and observations on society, institutions and contemporary life, 2018–2025.',
    stores: [play('9781908368478')],
    coverFallback: `${WP}/2026/08/9781908368171-695x1024.jpg`,
  },
  {
    id: 'udweg-aru-anudweg-3',
    group: 'assamese',
    title: 'উদ্বেগ আৰু অনুদ্বেগ',
    subtitle: 'Udweg Aru Anudweg, Volume III',
    brief: 'Writings from the COVID-19 pandemic: evidence, public health and public life in a time of uncertainty.',
    stores: [play('9781908368454')],
    coverFallback: `${WP}/2026/08/9781908368157-698x1024.jpg`,
  },

  // ---------------- World literature in Assamese translation ----------------
  {
    id: 'siddhartha',
    group: 'translations',
    title: 'সিদ্ধাৰ্থ: এটি ভাৰতীয় কাহিনী',
    subtitle: 'Siddhartha: An Indian Tale',
    credit: 'Hermann Hesse',
    brief: 'Hesse’s novel of a young man’s search for self-knowledge in the time of the Buddha, in a new Assamese translation.',
    stores: [play('9781908368492')],
    coverFallback: `${WP}/2026/08/Sidhartha.jpeg`,
  },
  {
    id: 'gullivers-travels',
    group: 'translations',
    title: 'গালিভাৰ্ছ ট্ৰেভেলছ',
    subtitle: 'Gulliver’s Travels',
    credit: 'Jonathan Swift',
    brief: 'Swift’s satirical voyages to Lilliput, Brobdingnag and beyond, in a new Assamese translation.',
    stores: [play('9781908368485')],
    coverFallback: `${WP}/2026/08/Gullivers.jpeg`,
  },
  {
    id: 'twelve-years-a-slave',
    group: 'translations',
    title: 'বাৰ বছৰ এজন দাস',
    subtitle: 'Twelve Years a Slave',
    credit: 'Solomon Northup',
    brief: 'Northup’s memoir of being kidnapped and held in slavery in the American South, in a new Assamese translation.',
    stores: [play('9781908368447')],
    coverFallback: `${WP}/2026/08/12-years.jpeg`,
  },
];
