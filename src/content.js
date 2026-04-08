
// 飲食店「燈火（TOMOSHIBI）」のコンテンツデータ

export const siteConfig = {
  name: '燈火',
  nameEn: 'TOMOSHIBI',
  tagline: '季節の薫りを、一皿に。',
  description:
    '厳選した旬の食材を丁寧に仕立てる和食料理店。静かな空間で、四季折々の味覚をお楽しみください。',
};

export const colors = {
  primary: '#D4A373',
  base: '#FAF6F1',
  sub: '#8B7355',
  accent: '#5C3D2E',
  text: '#2C1810',
  textLight: '#7A6B5D',
  overlay: 'rgba(44, 24, 16, 0.55)',
};

export const heroData = {
  image:
    'https://images.unsplash.com/photo-1553621042-f6e147245754?w=1920&h=1080&fit=crop&q=80',
  alt: '季節の和食コース料理',
};

export const menuItems = [
  {
    id: 1,
    rank: 1,
    name: '季節の八寸盛り合わせ',
    description:
      '月替わりの前菜を少量多種で。旬の野菜、魚介、豆腐を丁寧に仕立てた彩り豊かな一皿です。',
    price: 2200,
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&h=600&fit=crop&q=80',
    aspect: '4 / 3',
  },
  {
    id: 2,
    rank: 2,
    name: '黒毛和牛の炭火焼き',
    description:
      '厳選したA4ランクの黒毛和牛を備長炭でじっくりと。素材の旨みを引き出すシンプルな味付けで。',
    price: 3800,
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop&q=80',
    aspect: '4 / 3',
  },
  {
    id: 3,
    rank: 3,
    name: '鯛の昆布締め造り',
    description:
      '新鮮な真鯛を利尻昆布で丁寧に締めました。上品な旨みと繊細な食感をお楽しみください。',
    price: 1800,
    image:
      'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop&q=80',
    aspect: '4 / 3',
  },
  {
    id: 4,
    rank: 4,
    name: '季節の土鍋ご飯',
    description:
      '毎朝届く新米を土鍋で炊き上げます。季節の具材と共に、おこげの香ばしさもお楽しみいただけます。',
    price: 1500,
    image:
      'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=800&h=600&fit=crop&q=80',
    aspect: '4 / 3',
  },
  {
    id: 5,
    rank: 5,
    name: '抹茶と小豆の最中',
    description:
      '自家製餡と京都産抹茶アイスを薄皮最中で。食後のひとときを彩る季節の甘味です。',
    price: 900,
    image:
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&h=600&fit=crop&q=80',
    aspect: '4 / 3',
  },
];

export const shopInfo = {
  phone: '03-1234-5678',
  hours: [
    { label: '昼の部', time: '11:30 - 14:00（L.O. 13:30）' },
    { label: '夜の部', time: '17:30 - 22:00（L.O. 21:00）' },
  ],
  closedDay: '毎週月曜日（祝日の場合は翌火曜日）',
  seats: 'カウンター8席 / テーブル24席 / 個室2室（4名様・6名様）',
  address: '東京都渋谷区神宮前4-12-3 燈火ビル1F',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.169!2d139.7054!3d35.6654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDM5JzU1LjQiTiAxMznCsDQyJzE5LjQiRQ!5e0!3m2!1sja!2sjp!4v1',
  socialLinks: {
    instagram: 'https://www.instagram.com/',
    line: 'https://line.me/',
  },
};

export const narrativeSections = [
  {
    id: 'philosophy',
    heading: '料理への想い',
    body: '私たちは、食材との対話から料理を始めます。\n毎朝、市場に足を運び、その日もっとも輝いている素材を選び抜く。\nそこから生まれる一皿一皿が、お客様との大切な時間を彩ります。',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop&q=80',
    alt: '料理人が丁寧に盛り付けをしている様子',
  },
  {
    id: 'space',
    heading: '空間のしつらえ',
    body: '木と和紙が織りなす落ち着いた空間。\n季節の花を添えた床の間、柔らかな間接照明。\n日常の喧騒を忘れ、ゆったりとお過ごしいただける場所をご用意しています。',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&h=1080&fit=crop&q=80',
    alt: '和の趣きある落ち着いた店内',
  },
];
