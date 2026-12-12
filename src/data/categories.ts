import { ServiceCategory } from '../types/salon';
import { SALON_IMAGES } from './media';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'haircuts',
    name: 'Soch turmaklari va kesish',
    shortName: 'Soch kesish',
    description:
      'Yuz tuzilishingizga mos mualliflik kesimlari, kundalik va tantanali nafis turmaklar.',
    image: SALON_IMAGES.hairAtelier,
    serviceCountLabel: '16 ta xizmat',
  },
  {
    id: 'coloring',
    name: "Soch bo'yash va parvarish",
    shortName: "Soch bo'yash",
    description:
      "Balayaj, Airtouch, tabiiy yoritish hamda Olaplex va keratin bilan chuqur tiklash muolajalari.",
    image: SALON_IMAGES.hairAtelier,
    serviceCountLabel: '16 ta xizmat',
  },
  {
    id: 'manicure',
    name: 'Manikyur',
    shortName: 'Manikyur',
    description:
      "Apparat va yaponcha parvarish, mustahkamlovchi gel-lak hamda minimalistik badiiy tirnoq dizayni.",
    image: SALON_IMAGES.nailAtelier,
    serviceCountLabel: '14 ta xizmat',
  },
  {
    id: 'pedicure',
    name: 'Pedikyur',
    shortName: 'Pedikyur',
    description:
      'Smart-disk silliqlash, podologik parvarish, yumshoq kislotali pilling va atirgulli SPA vannalar.',
    image: SALON_IMAGES.nailAtelier,
    serviceCountLabel: '13 ta xizmat',
  },
  {
    id: 'makeup',
    name: 'Makiyaj',
    shortName: 'Makiyaj',
    description:
      'Tabiiy kundalik obrazlardan tortib kelinlar va HD fotosessiyalar uchun barqaror oqshom makiyajigacha.',
    image: SALON_IMAGES.makeupStudio,
    serviceCountLabel: '14 ta xizmat',
  },
  {
    id: 'skincare',
    name: 'Yuz parvarishi',
    shortName: 'Yuz parvarishi',
    description:
      'Gidropilling, skulptural Kobido massaji, yumshoq pillinglar va terini chuqur namlantirish dasturlari.',
    image: SALON_IMAGES.skincareSpa,
    serviceCountLabel: '16 ta xizmat',
  },
  {
    id: 'spa',
    name: 'Spa va tana parvarishi',
    shortName: 'SPA va tana',
    description:
      "Issiq vulqon toshlari, aromaterapiya, Himolay tuzi skrablari va bo'shashtiruvchi tana marosimlari.",
    image: SALON_IMAGES.skincareSpa,
    serviceCountLabel: '11 ta xizmat',
  },
  {
    id: 'packages',
    name: "Hashamatli to'plamlar",
    shortName: "To'plamlar",
    description:
      "To'y, tantanali tadbirlar va to'liq dam olish kuni uchun maxsus tuzilgan kompleks dasturlar.",
    image: SALON_IMAGES.heroInterior,
    serviceCountLabel: "8 ta to'plam",
  },
];
