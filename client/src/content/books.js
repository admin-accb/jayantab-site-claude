// Book catalogue, shown on /books and in the strip on the home page.
//
// Covers: put a JPG in client/public/images/books/ named after the book's id
// (for example images/books/still-curious.jpg). The site uses that file when it
// exists. Otherwise it uses `coverFallback` (the Amazon or Google Play cover),
// and failing that it draws a simple text cover.
//
// stores: one entry per shop. Add more (Amazon.in, Amazon.com, Apple Books…)
// in the same form when needed.

// Kindle editions use the same ASIN on every Amazon store.
// Amazon.in stops selling Kindle e-books after 26 February 2027, so its button
// disappears automatically from 27 February 2027 (see `until`).
const amazon = (asin) => [
  { label: 'Kindle · Amazon.co.uk', url: `https://www.amazon.co.uk/dp/${asin}` },
  { label: 'Kindle · Amazon.com', url: `https://www.amazon.com/dp/${asin}` },
  { label: 'Kindle · Amazon.in', url: `https://www.amazon.in/dp/${asin}`, until: '2027-02-27' },
];
// Google Play Books: `id` is the book's Play id (from its Play page address).
const play = (id) => ({ label: 'Google Play Books', url: `https://play.google.com/store/books/details?id=${id}` });
const amazonCover = (id) => `https://m.media-amazon.com/images/I/${encodeURIComponent(id)}._SL800_.jpg`;
const playCover = (id) => `https://play.google.com/books/publisher/content/images/frontcover/${id}?fife=w400-h600`;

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
    coverFallback: amazonCover('71PDLmJ824L'),
    more: { label: 'Explore the archive', url: '/still-curious' },
  },
  {
    id: 'still-underestimating-the-human-mind',
    group: 'english',
    title: 'Still Underestimating the Human Mind',
    subtitle: 'Human Intelligence in the Age of AI',
    brief: 'Human intelligence, consciousness and knowledge, and the arrival of artificial intelligence, with today’s technology brought into conversation with philosophical inquiry.',
    stores: [...amazon('B0HTKGKSFB')],
    coverFallback: amazonCover('61jJyEB2jHL'),
  },
  {
    id: 'assam-history-and-heritage',
    group: 'english',
    title: 'Assam: History and Heritage',
    subtitle: 'From Antiquity to Colonial Modernity',
    brief: 'Assam’s historical evolution, cultural inheritance and civilisational heritage, from antiquity to the colonial era.',
    stores: [...amazon('B0HW4ZD2YJ')],
    coverFallback: amazonCover('81tHeMP77OL'),
  },
  {
    id: 'beyond-the-positive-test',
    group: 'english',
    title: 'Beyond the Positive Test',
    subtitle: 'A Microbiologist’s Journey Through COVID-19, Uncertainty and Clinical Judgement',
    brief: 'A microbiologist’s reflection on diagnostic evidence, uncertainty and clinical judgement during the pandemic, drawing on work in England’s NHS and reflections on Assam.',
    stores: [...amazon('B0HW4Z3Y81')],
    coverFallback: amazonCover('61LK+V4Wx1L'),
  },
  {
    id: 'burhi-aair-sadhu',
    group: 'english',
    title: 'Burhi Aair Sadhu',
    subtitle: 'Grandmother’s Tales',
    credit: 'Lakshminath Bezbarua · translated by Dhritiman B. Sarma',
    brief: 'An illustrated English translation of Bezbarua’s celebrated collection of Assamese folktales, taking a classic of Assamese literature to an international readership.',
    stores: [...amazon('B0HTK82D65'), play('_Bw2EgAAQBAJ')],
    coverFallback: playCover('_Bw2EgAAQBAJ'),
  },

  // ---------------- Original Assamese writings ----------------
  {
    id: 'englander-chitthi',
    group: 'assamese',
    title: 'ইংলেণ্ডৰ চিঠি',
    subtitle: 'Englander Chitthi: A Decade in Letters — A Conversation with the Young and the World',
    brief: 'A decade of letters and reflections written from England.',
    stores: [play('zU4WEgAAQBAJ')],
    coverFallback: playCover('zU4WEgAAQBAJ'),
  },
  {
    id: 'udweg-aru-anudweg-1',
    group: 'assamese',
    title: 'উদ্বেগ আৰু অনুদ্বেগ',
    subtitle: 'Udweg Aru Anudweg, Volume I: Essays on Evidence, Ethics and Public Reasoning (2012–2017)',
    brief: 'Essays on evidence, ethics and public reasoning in Assamese life, 2012–2017.',
    stores: [play('92g-EgAAQBAJ')],
    coverFallback: playCover('92g-EgAAQBAJ'),
  },
  {
    id: 'udweg-aru-anudweg-2',
    group: 'assamese',
    title: 'উদ্বেগ আৰু অনুদ্বেগ',
    subtitle: 'Udweg Aru Anudweg, Volume II: Essays on Evidence, Society and Institutional Trust (2018–2025)',
    brief: 'Essays on evidence, society and trust in institutions, 2018–2025.',
    stores: [play('NWk-EgAAQBAJ')],
    coverFallback: playCover('NWk-EgAAQBAJ'),
  },
  {
    id: 'udweg-aru-anudweg-3',
    group: 'assamese',
    title: 'উদ্বেগ আৰু অনুদ্বেগ',
    subtitle: 'Udweg Aru Anudweg, Volume III: The COVID-19 Saga — Illusion and Reality (2020–2023)',
    brief: 'Writings from the COVID-19 pandemic, 2020–2023: evidence, public health and public life in a time of uncertainty.',
    stores: [play('nWk-EgAAQBAJ')],
    coverFallback: playCover('nWk-EgAAQBAJ'),
  },

  // ---------------- World literature in Assamese translation ----------------
  {
    id: 'siddhartha',
    group: 'translations',
    title: 'সিদ্ধাৰ্থ: এটি ভাৰতীয় কাহিনী',
    subtitle: 'Siddhartha: An Indian Tale',
    credit: 'Hermann Hesse',
    brief: 'Hesse’s novel of a young man’s search for self-knowledge in the time of the Buddha, in a new Assamese translation.',
    stores: [play('en0-EgAAQBAJ')],
    coverFallback: playCover('en0-EgAAQBAJ'),
  },
  {
    id: 'gullivers-travels',
    group: 'translations',
    title: 'গালিভাৰ্ছ ট্ৰেভেলছ',
    subtitle: 'Gulliver’s Travels',
    credit: 'Jonathan Swift',
    brief: 'Swift’s satirical voyages to Lilliput, Brobdingnag and beyond, in a new Assamese translation.',
    stores: [play('630-EgAAQBAJ')],
    coverFallback: playCover('630-EgAAQBAJ'),
  },
  {
    id: 'twelve-years-a-slave',
    group: 'translations',
    title: 'বাৰ বছৰ এজন দাস',
    subtitle: 'Twelve Years a Slave',
    credit: 'Solomon Northup',
    brief: 'Northup’s memoir of being kidnapped and held in slavery in the American South, in a new Assamese translation.',
    stores: [play('W34-EgAAQBAJ')],
    coverFallback: playCover('W34-EgAAQBAJ'),
  },
];
