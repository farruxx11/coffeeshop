export const CATEGORIES = [
  'Barchasi',
  'Issiq qahvalar',
  'Sovuq ichimliklar',
  'Shirinliklar',
  'Maxsus takliflar',
];

export const SIZE_OPTIONS = [
  { id: 'small', label: 'Kichik', price: 0, volume: '250 ml' },
  { id: 'medium', label: 'O‘rta', price: 5000, volume: '350 ml' },
  { id: 'large', label: 'Katta', price: 10000, volume: '450 ml' },
];

export const MILK_OPTIONS = [
  { id: 'regular', label: 'Oddiy sut', price: 0 },
  { id: 'oat', label: 'Suli suti', price: 6000 },
  { id: 'almond', label: 'Bodom suti', price: 8000 },
];

export const EXTRA_OPTIONS = [
  { id: 'extra_shot', label: 'Extra espresso shot', price: 7000 },
];

export const formatPrice = (amount) => {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`;
};

export const MENU_ITEMS = [
  {
    id: 'karamelli-latte',
    name: 'Karamelli Latte',
    category: 'Issiq qahvalar',
    price: 34000,
    description:
      'Yumshoq sut ko‘pigi, barra qovurilgan arabika espressosi va uy sharoitida tayyorlangan iliq karamel sousi.',
    image:
      'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=80',
    customizable: true,
    badge: 'Xit tanlov',
  },
  {
    id: 'klassik-kapuchino',
    name: 'Klassik Kapuchino',
    category: 'Issiq qahvalar',
    price: 28000,
    description:
      'Muvozanatli espresso va ipakdek mayin bug‘langan sut ko‘pigi uyg‘unligi — har tongning sevimli hamrohi.',
    image:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=80',
    customizable: true,
  },
  {
    id: 'ikki-hissa-espresso',
    name: 'Ikki hissa Espresso',
    category: 'Issiq qahvalar',
    price: 22000,
    description:
      'Efiopiya va Braziliya donalaridan tayyorlangan to‘yingan, shokolad va yong‘oq notali sof espresso.',
    image:
      'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=900&q=80',
    customizable: true,
  },
  {
    id: 'flet-uayt',
    name: 'Flet Uayt',
    category: 'Issiq qahvalar',
    price: 30000,
    description:
      'Ikki hissa espresso ustiga yupqa mikroköpik bilan quyilgan, boy qahva ta’mini saqlab qolgan ichimlik.',
    image:
      'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=900&q=80',
    customizable: true,
  },
  {
    id: 'muzli-amerikano',
    name: 'Muzli Amerikano',
    category: 'Sovuq ichimliklar',
    price: 26000,
    description:
      'Kristall muz kubiklari va salqin buloq suvi bilan uyg‘unlashgan tetiklashtiruvchi sof espresso.',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80',
    customizable: true,
  },
  {
    id: 'muzli-vanilli-latte',
    name: 'Muzli Vanilli Latte',
    category: 'Sovuq ichimliklar',
    price: 36000,
    description:
      'Madagaskar vanili siropi, sovuq sut va ikki hissa espressoning salqin va mayin uyg‘unligi.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    customizable: true,
    badge: 'Yozgi sevimli',
  },
  {
    id: 'bumble-qahva',
    name: 'Bumble Qahva',
    category: 'Maxsus takliflar',
    price: 38000,
    description:
      'Yangi siqilgan apelsin sharbati, karamel siropi va barra espresso qatlamlaridan iborat yorqin ta’m.',
    image:
      'https://images.unsplash.com/photo-1595434091143-b375ced5fe5c?auto=format&fit=crop&w=900&q=80',
    customizable: true,
    badge: 'Barista tavsiyasi',
  },
  {
    id: 'raf-lavandali',
    name: 'Lavandali Raf',
    category: 'Maxsus takliflar',
    price: 39000,
    description:
      'Tabiiy lavanda gullari damlamasi, qaymoq va espresso bilan ko‘pirtirilgan baxmaldek mayin ichimlik.',
    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80',
    customizable: true,
    badge: 'Maxsus retsept',
  },
  {
    id: 'issiq-shokolad',
    name: 'Belgiya Issiq Shokoladi',
    category: 'Issiq qahvalar',
    price: 32000,
    description:
      'Haqiqiy eritilgan qora shokolad va iliq sutdan tayyorlangan, kofeinsiz va qalbni isituvchi ichimlik.',
    image:
      'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=900&q=80',
    customizable: false,
  },
  {
    id: 'sariyogli-kruassan',
    name: 'Sariyog‘li Kruassan',
    category: 'Shirinliklar',
    price: 24000,
    description:
      'Fransuzcha retsept asosida pishirilgan, usti qarsildoq, ichi esa yumshoq qatlamli yangi pishiriq.',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
    customizable: false,
    badge: 'Issiq holda',
  },
  {
    id: 'san-sebastyan-chizkeyk',
    name: 'San-Sebastyan Chizkeyk',
    category: 'Shirinliklar',
    price: 42000,
    description:
      'Yumshoq qaymoqli ichki tuzilishga ega, usti karamellashgan klassik ispan chizkeyki.',
    image:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
    customizable: false,
  },
  {
    id: 'tiramisu-torti',
    name: 'Klassik Tiramisu',
    category: 'Shirinliklar',
    price: 38000,
    description:
      'Espresso shimdirilgan savoyardi pechenyesi va mayin maskarpone kremi uyg‘unligidagi italyan deserti.',
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80',
    customizable: false,
  },
];

export const BRANCHES = [
  {
    id: 'amir-temur',
    name: 'Markaziy filial — Amir Temur',
    address: 'Toshkent sh., Amir Temur shoh ko‘chasi, 45-uy',
    hours: 'Har kuni: 08:00 – 23:00',
    phone: '+998 71 200 45 10',
    feature: 'Keng terassa va sokin ish zonasi',
  },
  {
    id: 'tashkent-city',
    name: 'Tashkent City filiali',
    address: 'Toshkent sh., Furqat ko‘chasi, 12-uy',
    hours: 'Har kuni: 08:30 – 23:30',
    phone: '+998 71 200 45 20',
    feature: 'Park manzarali panoramik oynalar',
  },
  {
    id: 'chilonzor',
    name: 'Chilonzor filiali',
    address: 'Toshkent sh., Bunyodkor shoh ko‘chasi, 18-uy',
    hours: 'Har kuni: 08:00 – 22:30',
    phone: '+998 71 200 45 30',
    feature: 'O‘zingiz bilan olib ketish va tez xizmat',
  },
];
