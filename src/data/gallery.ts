import { GalleryItem } from '../types/salon';
import { SALON_IMAGES } from './media';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'BeautyBook Asosiy Zali',
    category: 'Salon interyeri',
    filterKey: 'interior',
    description:
      'Travertin marmar, pushti baxmal o‘rindiqlar va atirgul-oltin hoshiyali oynalar uyg‘unligidagi sokin go‘zallik makoni.',
    image: SALON_IMAGES.heroInterior,
    aspectClass: 'aspect-[16/10]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-2',
    title: 'Karamel Balayaj va Ipak To‘lqinlar',
    category: "Soch san'ati",
    filterKey: 'hair',
    description:
      'Quyosh nuridek tabiiy rang o‘tishlari va Olaplex himoyasi bilan yaratilgan sog‘lom, yaltiroq soch ko‘rinishi.',
    image: SALON_IMAGES.hairAtelier,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-3',
    title: 'Nafis Pushti Nude Manikyur',
    category: "Manikyur va qo'l parvarishi",
    filterKey: 'nails',
    description:
      'Yaponcha parvarish va shaffof pushti gel qoplama bilan yaratilgan tabiiy, pokiza qo‘l estetikasi.',
    image: SALON_IMAGES.nailAtelier,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-4',
    title: 'Kelin va Oqshom Makiyaji Studiyasi',
    category: 'Makiyaj',
    filterKey: 'makeup',
    description:
      'Lyuks kremli teksturalar va iliq neytral palitra yordamida terining tabiiy nurini ochuvchi vizaj san’ati.',
    image: SALON_IMAGES.makeupStudio,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-5',
    title: 'Pushti Kvars va Botanik Yuz SPA',
    category: 'SPA va yuz parvarishi',
    filterKey: 'spa',
    description:
      'Tabiiy zig‘ir sochiqlar, botanik yog‘lar va pushti kvars Gua-Sha toshlari bilan o‘tkaziladigan yuz marosimi.',
    image: SALON_IMAGES.skincareSpa,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-6',
    title: 'Kreativ Direktor Bilan Individual Maslahat',
    category: 'Salon interyeri',
    filterKey: 'interior',
    description:
      'Har bir tashrifdan avval mutaxassisimiz bilan uslub, rang va parvarish bo‘yicha shaxsiy suhbat o‘tkaziladi.',
    image: SALON_IMAGES.directorPortrait,
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
];
