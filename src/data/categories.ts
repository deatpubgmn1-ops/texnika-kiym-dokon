import { CategoryInfo, CollectionInfo } from '../types/store';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'elektronika',
    name: 'Elektronika va Audio',
    shortName: 'Elektronika',
    description:
      'Studiya quloqchinlari, simsiz akustika, kameralar, mexanik klaviaturalar va aqlli qurilmalar.',
    coverImage: '/images/products/p001.jpg',
    subcategories: ['Audio va Quloqchinlar', 'Foto va Video', 'Ish stoli texnikasi'],
  },
  {
    id: 'kiyim-kechak',
    name: 'Kiyim-kechak va Poyabzal',
    shortName: 'Kiyimlar',
    description:
      'Tabiiy jun paltolar, kashmir trikotaj, italyan charmli poyabzallar va minimalist kundalik liboslar.',
    coverImage: '/images/products/p023.jpg',
    subcategories: ['Ustki kiyimlar', 'Poyabzallar', 'Sumka va Aksessuarlar'],
  },
  {
    id: 'uy-interyer',
    name: 'Uy va Interyer',
    shortName: 'Uy jihozlari',
    description:
      'Travertin chiroqlar, sopol idishlar, qahva damlash anjomlari, eman mebel va tabiiy matolar.',
    coverImage: '/images/products/p044.jpg',
    subcategories: ['Qahva va Oshxona', 'Yoritish va Mebel', 'Dekor va To\'qimachilik'],
  },
  {
    id: 'soat-aksessuar',
    name: 'Soatlar va Aksessuarlar',
    shortName: 'Soatlar',
    description:
      'Mexanik va titan soatlar, qo\'lda tikilgan charm hamyonlar, ko\'zoynaklar va safar jomadonlari.',
    coverImage: '/images/products/p061.jpg',
    subcategories: ['Qo\'l soatlari', 'Charm buyumlar', 'Safar va Ish anjomlari'],
  },
  {
    id: 'gozallik-sport',
    name: 'Go\'zallik va Sport',
    shortName: 'Go\'zallik va Sport',
    description:
      'Botanik teri parvarishi, selektiv parfyumeriya, uy sporti uskunalari va tog\' sayohati jihozlari.',
    coverImage: '/images/products/p082.jpg',
    subcategories: ['Teri parvarishi va Atirlar', 'Fitnes va Yoga', 'Tabiat va Sayohat'],
  },
];

export const COLLECTIONS: CollectionInfo[] = [
  {
    id: 'toshkent-ofis',
    slug: 'toshkent-ofis-toplami',
    title: 'Zamonaviy Ish Muhiti',
    subtitle: 'Unumdorlik va nafis tartib uyg\'unligi',
    description:
      'Ish stolingizni tartibli va ilhomlantiruvchi makonga aylantiruvchi alyuminiy chiroq, mexanik klaviatura, yong\'oq organayzer va kofe damlash anjomlari.',
    coverImage: '/images/products/p011.jpg',
    productIds: ['p004', 'p011', 'p012', 'p015', 'p066', 'p075', 'p077', 'p080'],
  },
  {
    id: 'uy-qahvaxonasi',
    slug: 'uy-qahvaxonasi',
    title: 'Tonggi Qahva Marosimi',
    subtitle: 'Barista darajasidagi ta\'m har tong uyingizda',
    description:
      'Mat qora espresso apparati, qo\'lda maydalovchi yong\'oq tegirmon, quyma choynak va chinni V60 damlagich bilan mukammal qahva tayyorlang.',
    coverImage: '/images/products/p044.jpg',
    productIds: ['p044', 'p045', 'p046', 'p055', 'p056', 'p060', 'p050', 'p052'],
  },
  {
    id: 'kuz-qish-garderobi',
    slug: 'klassik-garderob',
    title: 'Kuz va Qish Garderobi',
    subtitle: 'Tabiiy jun, kashmir va haqiqiy charm',
    description:
      'Uzoq yillar xizmat qiladigan tuyajun palto, zamsh Chelsi etik, merino sharf va klassik trenchkotlardan iborat kapsula garderob.',
    coverImage: '/images/products/p022.jpg',
    productIds: ['p021', 'p022', 'p023', 'p024', 'p027', 'p029', 'p031', 'p034'],
  },
  {
    id: 'safar-hamrohi',
    slug: 'safar-va-sayohat',
    title: 'Safar va Sayohat Hamrohi',
    subtitle: 'Har bir manzilga tayyor ixcham va mustahkam buyumlar',
    description:
      'Alyuminiy jomadon, charm weekender sumka, pasport g\'ilofi, shovqin-bostiruvchi quloqchin va portativ quvvat manbalari.',
    coverImage: '/images/products/p074.jpg',
    productIds: ['p001', 'p009', 'p040', 'p071', 'p073', 'p074', 'p090', 'p100'],
  },
  {
    id: 'soglom-muvozanat',
    slug: 'soglom-turmush-va-parvarish',
    title: 'Tana va Ruh Muvozanati',
    subtitle: 'Botanik parvarish va faol mashg\'ulotlar',
    description:
      'Tabiiy po\'kakli yoga gilamchasi, nefrit massajer, kedr soya shami, efir moylari va fitnes anjomlari bir jamlanmada.',
    coverImage: '/images/products/p085.jpg',
    productIds: ['p081', 'p083', 'p085', 'p086', 'p087', 'p091', 'p092', 'p093'],
  },
];
