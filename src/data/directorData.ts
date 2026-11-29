export type WorkCategory = 'music-video' | 'drama' | 'model';

export interface DirectorWork {
  id: string;
  title: string;
  category: WorkCategory;
  categoryLabel: string;
  artist: string;
  label: string;
  views?: string;
  featured?: boolean;
  thumbnail: string;
  youtubeId?: string;
  youtubeUrl?: string;
  credits: {
    role: string;
    name: string;
  }[];
  year?: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  location: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  caption: string;
  group: 'bts' | 'interviews' | 'personalities';
  subtitle: string;
}

export interface AwardItem {
  id: string;
  title: string;
  year: string;
  organization: string;
  detail: string;
  image?: string;
}

export interface PressItem {
  id: string;
  outlet: string;
  headline: string;
  date: string;
  language: 'English' | 'Bengali';
  summary: string;
  image: string;
}

export const DIRECTOR_PROFILE = {
  brandName: 'Samsul Huda',
  fullName: 'Md Samsul Huda',
  roles: 'Actor · Director · Model',
  tagline:
    "Directing Bangladesh's music videos, dramas, and short films since 2015 — from stage plays at Bangladesh Shilpakala Academy to 8M+ views on screen.",
  heroPortrait: '/images/hero_portrait.jpg',
  showreelYoutubeId: 'em_NgtQ2hro',
  email: 'mdsamsul93@gmail.com',
  phone: '+880 1633-919191',
  whatsappUrl: 'https://wa.me/8801633919191',
  address: 'Block D, House 23, Road 06, Niketan, Gulshan, Dhaka-1212',
  socials: [
    { name: 'YouTube', url: 'https://www.youtube.com/@samsulhudabd' },
    { name: 'Facebook', url: 'https://www.facebook.com/samsulhuda6' },
    { name: 'Instagram', url: 'https://www.instagram.com/samsul_huda3' },
    { name: 'X', url: 'https://www.twitter.com/mdsamsul93' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/samsulhuda6' },
  ],
};

export const HERO_METRICS = [
  { value: '50+', label: 'Music Videos Directed' },
  { value: '8M+', label: 'Views on "Sundori"' },
  { value: '2015', label: 'Directing Since' },
  { value: '2022', label: 'AJFB Star Award' },
  { value: 'G. Sec.', label: 'BABISAS 2023–2025' },
];

export const DIRECTOR_WORKS: DirectorWork[] = [
  {
    id: 'sundori',
    title: 'Sundori',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Akassh Sen & Rumana Eti',
    label: "Ron's Music",
    views: '8M+ Views',
    featured: true,
    thumbnail: '/images/works/sundori.jpg',
    youtubeId: 'em_NgtQ2hro',
    youtubeUrl: 'https://www.youtube.com/watch?v=em_NgtQ2hro',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singers', name: 'Akassh Sen & Rumana Eti' },
      { role: 'Lyricist', name: 'Khondokar Razu' },
      { role: 'Tune & Music', name: 'Amit' },
      { role: 'Cast', name: 'Asif Imrose & Tanha Tasnia' },
      { role: 'Label', name: "Ron's Music" },
    ],
  },
  {
    id: 'shunnota',
    title: 'Aaj Keno Shunnota',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Akassh Sen',
    label: 'My Sound',
    views: '1.5M+ Views',
    thumbnail: '/images/works/shunnota.jpg',
    youtubeId: 'srCg-vBfZQM',
    youtubeUrl: 'https://www.youtube.com/watch?v=srCg-vBfZQM',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer', name: 'Akassh Sen' },
      { role: 'Lyricist', name: 'HM Ripon' },
      { role: 'Tune & Music', name: 'Amit' },
      { role: 'Cast', name: 'Akassh Sen, Liana Lia & Luna' },
      { role: 'Label', name: 'My Sound' },
    ],
  },
  {
    id: 'tomar-majhe',
    title: 'Tomar Majhe',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Arfin Rumey',
    label: 'My Sound',
    views: '1M+ Views',
    thumbnail: '/images/works/tomar_majhe.jpg',
    youtubeId: 'Zz97Kqc9vws',
    youtubeUrl: 'https://www.youtube.com/watch?v=Zz97Kqc9vws',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer & Music', name: 'Arfin Rumey' },
      { role: 'Lyricist', name: 'HM Ripon' },
      { role: 'Tune', name: 'Amit' },
      { role: 'Cast', name: 'Arfin Rumey & Affri' },
      { role: 'Label', name: 'My Sound' },
    ],
  },
  {
    id: 'musafir',
    title: 'Musafir',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Shohag',
    label: 'Blue Dream',
    thumbnail: '/images/works/musafir.jpg',
    youtubeId: 'MTicXK2SD2c',
    youtubeUrl: 'https://www.youtube.com/watch?v=MTicXK2SD2c',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer, Tune & Music', name: 'Shohag' },
      { role: 'Lyricist', name: 'Imran' },
      { role: 'Cast', name: 'Shipan Mitra & Susmita Shinha' },
      { role: 'Label', name: 'Blue Dream' },
    ],
  },
  {
    id: 'kiye-maya',
    title: 'Ki Je Maya',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Akassh Sen & Badhon Sarker Puja',
    label: 'Blue Dream',
    thumbnail: '/images/works/kiye_maya.jpg',
    youtubeId: 'Swfd0Fre8h8',
    youtubeUrl: 'https://www.youtube.com/watch?v=Swfd0Fre8h8',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singers', name: 'Akassh Sen & Badhon Sarker Puja' },
      { role: 'Lyrics', name: 'Mehedi Hasan Limon' },
      { role: 'Tune & Music', name: 'Yeasin Hossain Neru' },
      { role: 'Cast', name: 'Siam Mridha & Papri Payel' },
      { role: 'Label', name: 'Blue Dream' },
    ],
  },
  {
    id: 'jaan-swami',
    title: 'Janu Saami',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'FA Pritom ft. Tosiba',
    label: 'Tosiba Begum',
    thumbnail: '/images/works/jaan_swami.jpg',
    youtubeId: 'yjlPQ6kuTx0',
    youtubeUrl: 'https://www.youtube.com/watch?v=yjlPQ6kuTx0',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer', name: 'Tosiba' },
      { role: 'Composition', name: 'FA Pritom' },
      { role: 'Lyricist', name: 'Elias Hussain' },
      { role: 'Cast', name: 'Alif Chowdhury & Joyshree Debi' },
      { role: 'Label', name: 'Tosiba Begum' },
    ],
  },
  {
    id: 'kala-babu',
    title: 'Kala Babu',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'FA Sumon & Tosiba Begum',
    label: 'G-Series',
    thumbnail: '/images/works/kala_babu.jpg',
    youtubeId: 'qcVTqgG2NKE',
    youtubeUrl: 'https://www.youtube.com/watch?v=qcVTqgG2NKE',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singers', name: 'FA Sumon & Tosiba' },
      { role: 'Lyricist', name: 'Elias Hussain' },
      { role: 'Composition', name: 'FA Pritom' },
      { role: 'Music Director', name: 'Sk Sagor Shaan' },
      { role: 'Cast', name: 'Alif Chowdhury & Pronome' },
      { role: 'Label', name: 'G-Series' },
    ],
  },
  {
    id: 'piriter-maira-ban',
    title: 'Piriter Maira Ban',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Samia Lipi & FA Pritom',
    label: 'BD29 Music',
    thumbnail: '/images/works/piriter_maira_ban.jpg',
    youtubeId: 'pNQxkkBqNys',
    youtubeUrl: 'https://www.youtube.com/watch?v=pNQxkkBqNys',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singers', name: 'Samia Lipi & FA Pritom' },
      { role: 'Lyrics', name: 'NI Bulbul' },
      { role: 'Composer', name: 'FA Pritom' },
      { role: 'Music', name: 'Sajeeb Chowdhury' },
      { role: 'Cast', name: 'Shadiqur Shimul & Dipannita' },
      { role: 'Label', name: 'BD29 Music' },
    ],
  },
  {
    id: 'lal-chan',
    title: 'Lal Chan',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'J Alam & Tosiba Begum',
    label: 'My Sound',
    thumbnail: '/images/works/lal_chan.jpg',
    youtubeId: '5RnXadnqJpE',
    youtubeUrl: 'https://www.youtube.com/watch?v=5RnXadnqJpE',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singers', name: 'J Alam & Tosiba Begum' },
      { role: 'Lyricist', name: 'Atiqur Rahman' },
      { role: 'Tune', name: 'FA Pritom' },
      { role: 'Music', name: 'Sk Sagor Shaan' },
      { role: 'Cast', name: 'Zeree Geniuss & Aanfi Sinha' },
      { role: 'Label', name: 'My Sound' },
    ],
  },
  {
    id: 'khela-hobe',
    title: 'Khela Hobe Do or Die',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Jisan Khan Shuvo & Ayesha Moushumi',
    label: 'D For Drama',
    thumbnail: '/images/works/khela_hobe.jpg',
    youtubeId: 'ctsAyV-NUQo',
    youtubeUrl: 'https://www.youtube.com/watch?v=ctsAyV-NUQo',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singers', name: 'Jisan Khan Shuvo, Ayesha Moushumi, Yeasin Hossain Neru' },
      { role: 'Lyrics', name: 'Mehedi Hasan Limon' },
      { role: 'Tune & Music', name: 'Yeasin Hossain Neru' },
      { role: 'Cast', name: 'Zeba Jannat, Jisan Khan Shuvo, Ayesha Moushumi' },
      { role: 'Label', name: 'D For Drama' },
    ],
  },
  {
    id: 'corporate-gutibaz',
    title: 'Corporate Gutibaz',
    category: 'drama',
    categoryLabel: 'Television Drama',
    artist: 'Siam Mridha & Farzana Ahsan Mihi',
    label: 'Dg Production',
    thumbnail: '/images/works/corporate_gutibaz.jpg',
    youtubeId: 'UcdW55xtyNg',
    youtubeUrl: 'https://www.youtube.com/watch?v=UcdW55xtyNg',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Script', name: 'Bidyut Roy' },
      { role: 'Cast', name: 'Siam Mridha & Farzana Ahsan Mihi' },
      { role: 'Produced By', name: 'Porosh' },
      { role: 'Media Production', name: 'Dg Production' },
    ],
  },
  {
    id: 'sesh-dekha',
    title: 'Sesh Dekha',
    category: 'drama',
    categoryLabel: 'Short Film',
    artist: 'Short Film Production',
    label: 'Director Cut',
    thumbnail: '/images/works/sesh_dekha.jpg',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Format', name: 'Narrative Short Film' },
    ],
  },
  {
    id: 'golpota-majnur',
    title: 'Golpota Majnur',
    category: 'drama',
    categoryLabel: 'Television Drama',
    artist: 'Al Amin & Team',
    label: 'Artbox YouTube',
    thumbnail: '/images/works/golpota_majnur.jpg',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Format', name: 'Special Television Drama' },
    ],
  },
  {
    id: 'boshonto-batashe',
    title: 'Boshonto Batashe',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Shohely',
    label: 'My Sound',
    thumbnail: '/images/works/boshonto_batashe.jpg',
    youtubeId: 'SIoUZL3IKrE',
    youtubeUrl: 'https://www.youtube.com/watch?v=SIoUZL3IKrE',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer', name: 'Shohely' },
      { role: 'Cast', name: 'Bipasha Kabir' },
      { role: 'Lyrics', name: 'Pradip Saha' },
      { role: 'Tune & Music', name: 'Amit Chatterjee' },
      { role: 'Album', name: 'Moner Kotha' },
      { role: 'Label', name: 'My Sound' },
    ],
  },
  {
    id: 'maltu',
    title: 'Maltu',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Onim Khan',
    label: 'My Sound',
    thumbnail: '/images/works/maltu.jpg',
    youtubeId: 'TfseYLz0Co0',
    youtubeUrl: 'https://www.youtube.com/watch?v=TfseYLz0Co0',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer, Tune & Music', name: 'Onim Khan' },
      { role: 'Lyricist', name: 'Nirob Forazi' },
      { role: 'Cast', name: 'Mukul Jamil, Alif, Niloy, Shams, Dhroobo, Anamika' },
      { role: 'Label', name: 'My Sound' },
    ],
  },
  {
    id: 'ek-poloke',
    title: 'Ek Poloke',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Arfin Rumey',
    label: 'My Sound',
    thumbnail: '/images/works/ek_poloke.jpg',
    youtubeId: 'QlfA2KqhSTk',
    youtubeUrl: 'https://www.youtube.com/watch?v=QlfA2KqhSTk',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer & Music', name: 'Arfin Rumey' },
      { role: 'Lyricist', name: 'HM Ripon' },
      { role: 'Tune', name: 'Amit' },
      { role: 'Cast', name: 'Arfin Rumey & Priyanka Zaman' },
      { role: 'Label', name: 'My Sound' },
    ],
  },
  {
    id: 'iccher-janala',
    title: 'Iccher Janala',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Sarwar Hossain Bhuyan',
    label: 'SHB',
    thumbnail: '/images/works/iccher_janala.jpg',
    youtubeId: 'bmcRZ1Tfn9M',
    youtubeUrl: 'https://www.youtube.com/watch?v=bmcRZ1Tfn9M',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer', name: 'Sarwar Hossain Bhuyan' },
      { role: 'Cast', name: 'Alvi Mamun & Ashpiya Ohi' },
      { role: 'Lyrics', name: 'Pradip Saha' },
      { role: 'Tune & Music', name: 'Amit Chatterjee' },
      { role: 'Label', name: 'SHB' },
    ],
  },
  {
    id: 'tui-amari',
    title: 'Tui Amari',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'FA Sumon',
    label: 'Chondro Tv',
    thumbnail: '/images/works/tui_amari.jpg',
    youtubeId: '0G33EU6tH7s',
    youtubeUrl: 'https://www.youtube.com/watch?v=0G33EU6tH7s',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer', name: 'FA Sumon' },
      { role: 'Lyric, Tune & Music', name: 'Rupak Tiary (India)' },
      { role: 'Cast', name: 'Abdul Aziz & Susmita Sinha' },
      { role: 'Label', name: 'Chondro Tv' },
    ],
  },
  {
    id: 'valobashi-tomake',
    title: 'Valobashi Tomake',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Kazi Shuvo & Nodi',
    label: 'My Sound',
    thumbnail: '/images/works/valobashi_tomake.jpg',
    youtubeId: 't3bEjcDU6sc',
    youtubeUrl: 'https://www.youtube.com/watch?v=t3bEjcDU6sc',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singers', name: 'Kazi Shuvo & Nodi' },
      { role: 'Lyricist', name: 'Robiul Islam Jibon' },
      { role: 'Tune & Music', name: 'Rabbi RB' },
      { role: 'Cast', name: 'Sadman & Susmita' },
      { role: 'Label', name: 'My Sound' },
    ],
  },
  {
    id: 'tumi-chara',
    title: 'Tumi Chara',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Mahtim Shakib',
    label: 'Blue Dream',
    thumbnail: '/images/works/tumi_chara.jpg',
    youtubeId: 'QWQs1uQhaa4',
    youtubeUrl: 'https://www.youtube.com/watch?v=QWQs1uQhaa4',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer', name: 'Mahtim Shakib' },
      { role: 'Lyrics', name: 'Mehedi Hasan Limon' },
      { role: 'Tune & Music', name: 'Shahriar Alam Marcell' },
      { role: 'Cast', name: 'Ashik Chowdhury & Irin Afrose' },
      { role: 'Label', name: 'Blue Dream' },
    ],
  },
  {
    id: 'sarati-jonom',
    title: 'Sarati Jonom',
    category: 'music-video',
    categoryLabel: 'Music Video',
    artist: 'Tausif',
    label: 'My Sound',
    thumbnail: '/images/works/sarati_jonom.jpg',
    youtubeId: 'PsSho8zLJAs',
    youtubeUrl: 'https://www.youtube.com/watch?v=PsSho8zLJAs',
    credits: [
      { role: 'Director', name: 'Md Samsul Huda' },
      { role: 'Singer', name: 'Tausif' },
      { role: 'Lyricist', name: 'HM Ripon' },
      { role: 'Tune & Music', name: 'Amit' },
      { role: 'Cast', name: 'Sabbir & Raka' },
      { role: 'Label', name: 'My Sound' },
    ],
  },
  {
    id: 'tumi-bihone',
    title: 'Tumi Bihone',
    category: 'model',
    categoryLabel: 'As Model',
    artist: 'Rakib Mosabbir',
    label: 'Laser Vision',
    year: '2013',
    thumbnail: '/images/works/tumi_bihone.jpg',
    credits: [
      { role: 'Lead Model', name: 'Md Samsul Huda' },
      { role: 'Singer, Lyric & Music', name: 'Rakib Mosabbir' },
      { role: 'Label', name: 'Laser Vision' },
    ],
  },
  {
    id: 'jaadure',
    title: 'Jaadure',
    category: 'model',
    categoryLabel: 'As Model',
    artist: 'FA Sumon',
    label: 'G-Series',
    thumbnail: '/images/works/jaadure.jpg',
    credits: [
      { role: 'Lead Model', name: 'Md Samsul Huda' },
      { role: 'Singer, Tune & Music', name: 'FA Sumon' },
      { role: 'Lyricist', name: 'Shohag Waziullah' },
      { role: 'Label', name: 'G-Series' },
    ],
  },
  {
    id: 'ei-bukete',
    title: 'Ei Bukete',
    category: 'model',
    categoryLabel: 'As Model',
    artist: 'Tausif & Farabi',
    label: 'CD Choice',
    thumbnail: '/images/works/ei_bukete.jpg',
    credits: [
      { role: 'Lead Model', name: 'Md Samsul Huda' },
      { role: 'Singers', name: 'Tausif & Farabi' },
      { role: 'Label', name: 'CD Choice' },
    ],
  },
  {
    id: 'bondhure-tor-buker-vitor',
    title: 'Bondhure Tor Buker Vitor',
    category: 'model',
    categoryLabel: 'As Model',
    artist: 'FA Sumon & Shilpi Biswash',
    label: 'G-Series',
    year: '2015',
    thumbnail: '/images/works/bondhure_tor_buker_vitor.jpg',
    credits: [
      { role: 'Lead Model', name: 'Md Samsul Huda & Samira Khan Mahi' },
      { role: 'Singers', name: 'FA Sumon & Shilpi Biswash' },
      { role: 'Lyricist', name: 'Tarikul Islam' },
      { role: 'Label', name: 'G-Series' },
    ],
  },
  {
    id: 'bishal-ek-prithibi',
    title: 'Bishal Ek Prithibi',
    category: 'model',
    categoryLabel: 'As Model',
    artist: 'SD Sagor',
    label: 'CD Choice',
    thumbnail: '/images/works/bishal_ek_prithibi.jpg',
    credits: [
      { role: 'Lead Model', name: 'Md Samsul Huda' },
      { role: 'Singer', name: 'SD Sagor' },
      { role: 'Label', name: 'CD Choice' },
    ],
  },
  {
    id: 'dhur-shimanay',
    title: 'Dhur Shimanay',
    category: 'model',
    categoryLabel: 'As Model',
    artist: 'Belal & Nowrin',
    label: 'C Music',
    thumbnail: '/images/works/dhur_shimanay.jpg',
    credits: [
      { role: 'Lead Model', name: 'Md Samsul Huda' },
      { role: 'Singers', name: 'Belal & Nowrin' },
      { role: 'Label', name: 'C Music' },
    ],
  },
];

export const CAREER_TIMELINE: TimelineMilestone[] = [
  {
    year: '2010',
    title: 'First Stage Performance — "Raktokamal"',
    location: 'Haimchar, Chandpur',
    description:
      'Born on August 20, 1995 in Haimchar, Chandpur. Made his theatrical debut in the school stage play "Raktokamal" right after SSC examinations.',
  },
  {
    year: '2011–2012',
    title: 'Dhaka Theatre & Fashion Recognition',
    location: 'Bangladesh Shilpakala Academy',
    description:
      'Admitted to Rajdhani Polytechnic Institute, Dhaka. Won acclaim at the Binodon Bhuban Eid Fashion Competition (2012) and performed regularly on stage with Onggikar Natya Dal.',
  },
  {
    year: '2013–2014',
    title: 'Music Video Modeling & Maasranga TV Drama',
    location: 'Dhaka',
    description:
      'Debuted as lead model in Rakib Mosabbir\'s "Tumi Bihone" (Laser Vision), followed by "Jaadure", "Ei Bukete", "Bishal Ek Prithibi", and Maasranga TV drama "Unpredictable".',
  },
  {
    year: '2015–2021',
    title: 'Directorial Breakthrough Across Major Labels',
    location: 'G-Series · My Sound · Blue Dream',
    description:
      'Directed 50+ music videos including 8M+ hit "Sundori", "Aaj Keno Shunnota" (1.5M+), "Tomar Majhe" (1M+), plus short films "Sesh Dekha", "Uro Chithi", "Meyeti", and dramas.',
  },
  {
    year: '2022–2025',
    title: 'AJFB Star Award & BABISAS General Secretary',
    location: 'National Media & Journalism',
    description:
      'Awarded AJFB Star Award 2022 for Direction (ATN Bangla media partner). Active member of BACHSAS and elected General Secretary of BABISAS for the 2023–2025 executive term.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bts-1',
    src: '/images/bts/bts_01.jpg',
    caption: 'Reviewing live monitor playback on location',
    subtitle: 'Camera & Monitor Setup',
    group: 'bts',
  },
  {
    id: 'bts-2',
    src: '/images/bts/bts_02.jpg',
    caption: 'Framing an outdoor sequence behind the cinema rig',
    subtitle: 'Principal Photography',
    group: 'bts',
  },
  {
    id: 'bts-3',
    src: '/images/bts/bts_03.jpg',
    caption: 'Blocking scene choreography with cast and crew',
    subtitle: 'Set Direction',
    group: 'bts',
  },
  {
    id: 'bts-4',
    src: '/images/bts/bts_04.jpg',
    caption: 'Outdoor daylight shoot briefing with lead actors',
    subtitle: 'Location Shoot',
    group: 'bts',
  },
  {
    id: 'bts-5',
    src: '/images/bts/bts_05.jpg',
    caption: 'FDC Studio set playback & continuity check',
    subtitle: 'FDC Studio Dhaka',
    group: 'bts',
  },
  {
    id: 'bts-6',
    src: '/images/bts/bts_06.jpg',
    caption: 'Coordinating lens and camera movement on set',
    subtitle: 'Camera Crew',
    group: 'bts',
  },
  {
    id: 'bts-7',
    src: '/images/bts/bts_07.jpg',
    caption: 'Cast and production unit portrait on location',
    subtitle: 'Music Video Unit',
    group: 'bts',
  },
  {
    id: 'bts-8',
    src: '/images/bts/bts_08.jpg',
    caption: 'Festive sequence wrap with full crew',
    subtitle: 'Location Wrap',
    group: 'bts',
  },
  {
    id: 'bts-9',
    src: '/images/bts/bts_09.jpg',
    caption: 'Indoor studio lighting setup with production team',
    subtitle: 'Studio Shoot',
    group: 'bts',
  },
  {
    id: 'bts-10',
    src: '/images/bts/bts_10.jpg',
    caption: 'Street sequence walk-through in Dhaka',
    subtitle: 'Exterior Blocking',
    group: 'bts',
  },
  {
    id: 'bts-11',
    src: '/images/bts/bts_11.jpg',
    caption: 'Pre-shoot production meeting with technical crew',
    subtitle: 'Pre-Production',
    group: 'bts',
  },
  {
    id: 'bts-12',
    src: '/images/bts/bts_12.jpg',
    caption: 'Cinema camera rig setup for music video shoot',
    subtitle: 'Production Rig',
    group: 'bts',
  },
  {
    id: 'iv-1',
    src: '/images/interviews/interview_01.jpg',
    caption: 'Speaking to national television entertainment reporters',
    subtitle: 'Blue Dream Music Launch',
    group: 'interviews',
  },
  {
    id: 'iv-2',
    src: '/images/interviews/interview_02.jpg',
    caption: 'Live television coverage at official music video premiere',
    subtitle: 'Press & Broadcast',
    group: 'interviews',
  },
  {
    id: 'iv-3',
    src: '/images/interviews/interview_03.jpg',
    caption: 'On-set television interview during outdoor production',
    subtitle: 'Set Coverage',
    group: 'interviews',
  },
  {
    id: 'iv-4',
    src: '/images/interviews/interview_04.jpg',
    caption: 'Sharing directorial insights for upcoming drama projects',
    subtitle: 'Broadcast Feature',
    group: 'interviews',
  },
  {
    id: 'mp-1',
    src: '/images/personalities/person_01.jpg',
    caption: 'With singer & composer Arfin Rumey on set',
    subtitle: 'Music Collaboration',
    group: 'personalities',
  },
  {
    id: 'mp-2',
    src: '/images/personalities/person_02.jpg',
    caption: 'Outdoor production moment with Arfin Rumey',
    subtitle: 'Tomar Majhe / Ek Poloke',
    group: 'personalities',
  },
  {
    id: 'mp-3',
    src: '/images/personalities/person_03.jpg',
    caption: 'With acclaimed television actress Mehazabien Chowdhury',
    subtitle: 'Media Event',
    group: 'personalities',
  },
  {
    id: 'mp-4',
    src: '/images/personalities/person_04.jpg',
    caption: 'With film actress Bidya Sinha Saha Mim',
    subtitle: 'Cultural Event',
    group: 'personalities',
  },
  {
    id: 'mp-5',
    src: '/images/personalities/person_05.jpg',
    caption: 'With film actress Apu Biswas',
    subtitle: 'Industry Gathering',
    group: 'personalities',
  },
  {
    id: 'mp-6',
    src: '/images/personalities/person_06.jpg',
    caption: 'With acclaimed music composer & singer Habib Wahid',
    subtitle: 'Music Industry',
    group: 'personalities',
  },
  {
    id: 'mp-7',
    src: '/images/personalities/person_07.jpg',
    caption: 'With veteran actor & director Mir Sabbir',
    subtitle: 'Drama Fraternity',
    group: 'personalities',
  },
  {
    id: 'mp-8',
    src: '/images/personalities/person_08.jpg',
    caption: 'With senior Bangladeshi film actor Misha Sawdagor',
    subtitle: 'Film Community',
    group: 'personalities',
  },
  {
    id: 'mp-9',
    src: '/images/personalities/person_09.jpg',
    caption: 'DMP Cultural Gala with media colleagues',
    subtitle: 'Cultural Program',
    group: 'personalities',
  },
  {
    id: 'mp-10',
    src: '/images/personalities/person_10.jpg',
    caption: 'With television actors & production colleagues',
    subtitle: 'Industry Meet',
    group: 'personalities',
  },
  {
    id: 'mp-11',
    src: '/images/personalities/person_11.jpg',
    caption: 'Cultural ceremony portrait with fellow artists',
    subtitle: 'BABISAS Event',
    group: 'personalities',
  },
  {
    id: 'mp-12',
    src: '/images/personalities/person_12.jpg',
    caption: 'With veteran actor Subrata',
    subtitle: 'Studio Visit',
    group: 'personalities',
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'ajfb-2022',
    title: 'AJFB Star Award — Best Director',
    year: '2022',
    organization: 'Artist Journalist Foundation of Bangladesh (ATN Bangla Partner)',
    detail: 'Certificate of Appreciation presented on November 12, 2022 for special achievement in Bangladesh media.',
    image: '/images/awards/ajfb_certificate_2022.jpg',
  },
  {
    id: 'babisas-2023',
    title: 'General Secretary — BABISAS',
    year: '2023–2025',
    organization: 'Bangladesh Entertainment Journalists Association (Gov. Reg. No. 07147)',
    detail: 'Elected General Secretary alongside President Abul Hossain Majumder, organizing national cultural honors.',
    image: '/images/awards/award_03.jpg',
  },
  {
    id: 'binodon-2012',
    title: 'Binodon Bhuban Eid Fashion Competition',
    year: '2012',
    organization: 'Binodon Bhuban Magazine',
    detail: 'Widely acclaimed and awarded certificate of distinction for fashion & stage presentation.',
    image: '/images/awards/award_01.jpg',
  },
  {
    id: 'bachsas',
    title: 'Active Member — BACHSAS',
    year: 'Ongoing',
    organization: 'Bangladesh Film Journalists Association',
    detail: 'Contributing entertainment journalist covering film, television, music, and stage arts.',
    image: '/images/awards/award_02.jpg',
  },
];

export const PRESS_CLIPPINGS: PressItem[] = [
  {
    id: 'daily-post',
    outlet: 'The Daily Post',
    headline: 'Minister impressed by Samsul Huda at the tidy ceremony',
    date: 'February 2024',
    language: 'English',
    summary:
      'Coverage of Liberation War Affairs Minister AKM Mozammel Huq praising Samsul Huda for organizing the BABISAS Award & Fashion Show and announcing his upcoming drama "Golpota Majnur".',
    image: '/images/press/daily_post.jpg',
  },
  {
    id: 'new-nation',
    outlet: 'The New Nation',
    headline: "Shamsul-Samira's music video",
    date: '19 May 2015',
    language: 'English',
    summary:
      'Entertainment report spotlighting the G-Series music video "Bondhure Tor Buker Vitor" featuring Samsul Huda and Samira Khan Mahi.',
    image: '/images/press/new_nation.jpg',
  },
  {
    id: 'naya-diganta',
    outlet: 'Naya Diganta',
    headline: 'পরিপাটি-গোছানো অনুষ্ঠানে সামছুল হুদায় মুগ্ধ মন্ত্রী',
    date: '2024',
    language: 'Bengali',
    summary:
      'National daily feature on Samsul Huda’s transition from directing over a hundred music videos to crafting television dramas and planning future feature films.',
    image: '/images/press/naya_diganta.jpg',
  },
  {
    id: 'manobkantha',
    outlet: 'Manobkantha',
    headline: 'সামছুল হুদার কাছে ২০২৩ চ্যালেঞ্জের বছর',
    date: 'January 2023',
    language: 'Bengali',
    summary:
      'Profile tracing Samsul Huda’s early inspiration from Mostofa Sarwar Farooki’s "Television" through 100+ music video productions.',
    image: '/images/press/manobkantha.jpg',
  },
  {
    id: 'sangbad-protidin',
    outlet: 'Sangbad Protidin',
    headline: '২০২৩ সালে নাটক নির্মাণে ব্যস্ত থাকতে চান সামছুল হুদা',
    date: 'January 2023',
    language: 'Bengali',
    summary:
      'Interview highlighting Samsul Huda’s roadmap for television drama direction as a stepping stone toward full-length cinema.',
    image: '/images/press/sangbad_protidin.jpg',
  },
  {
    id: 'karatoa',
    outlet: 'Karatoa',
    headline: 'সামছুল হুদার কাছে ২০২৩ চ্যালেঞ্জের বছর...',
    date: 'January 2023',
    language: 'Bengali',
    summary:
      'Detailed filmography recap citing "Sundori", "Shunnota", "Tomar Majhe", "Ek Poloke", "Kala Babu", and "Tumi Chara".',
    image: '/images/press/karatoa.jpg',
  },
  {
    id: 'business-bangladesh',
    outlet: 'Business Bangladesh',
    headline: 'সামছুল হুদার কাছে ২০২৩ চ্যালেঞ্জের বছর...',
    date: '25 January 2023',
    language: 'Bengali',
    summary:
      'Feature on Samsul Huda becoming a trusted director for leading Bangladeshi music labels and production houses.',
    image: '/images/press/business_bangladesh.jpg',
  },
  {
    id: 'daily-tribunal',
    outlet: 'Tribunal',
    headline: 'Samsul Huda takes 2023 as Challenge',
    date: '2023',
    language: 'English',
    summary:
      'The Daily Tribunal profile examining Samsul Huda’s century of music videos and his ambition to write and direct feature dramas and cinema.',
    image: '/images/press/daily_tribunal.jpg',
  },
  {
    id: 'jugantor',
    outlet: 'Jugantor',
    headline: 'হুদার চ্যালেঞ্জের বছর',
    date: '2023',
    language: 'Bengali',
    summary:
      'Anandonagar report spotlighting Samsul Huda’s collaborations with Arfin Rumey, Akassh Sen, Kazi Shuvo, and Mahtim Shakib.',
    image: '/images/press/jugantor.jpg',
  },
];
