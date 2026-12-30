// Метаданные локаций для первых 12 проектов (id 1..12).
// DummyJSON отдаёт только товары, поэтому название участка, фото поля,
// город, страна, регион, размер участка и координаты добавляются на клиенте по id проекта.

import fieldImg from '@/assets/images/field.jpg';
import edenbridgeImg from '@/assets/images/field-in-Edenbridge.jpg';
import trysullImg from '@/assets/images/field-in-Trysull.jpg';
import waldbergheimImg from '@/assets/images/field-in-Waldbergheim.jpg';
import heroFeature1Img from '@/assets/images/hero-feature-1.jpg';
import heroFeature2Img from '@/assets/images/hero-feature-2.jpg';
import heroFeature3Img from '@/assets/images/hero-feature-3.jpg';

export const locationsMeta = {
  1: {
    title: 'Green Acres Ranch',
    image: fieldImg,
    country: 'Germany',
    city: 'Munster',
    region: 'North Rhine-Westphalia',
    plotSize: '60 sqm',
    latitude: 51.9607,
    longitude: 7.6261,
  },
  2: {
    title: 'Waldbergheim Vineyard Plots',
    image: waldbergheimImg,
    country: 'Germany',
    city: 'Waldbergheim',
    region: 'Hesse',
    plotSize: '30 sqm',
    latitude: 50.0511,
    longitude: 8.5786,
  },
  3: {
    title: 'Edenbridge Meadow',
    image: edenbridgeImg,
    country: 'United Kingdom',
    city: 'Edenbridge',
    region: 'Kent',
    plotSize: '60 sqm',
    latitude: 51.3905,
    longitude: 0.0652,
  },
  4: {
    title: 'Trysull Pastures',
    image: trysullImg,
    country: 'United Kingdom',
    city: 'Trysull',
    region: 'Staffordshire',
    plotSize: '30 sqm',
    latitude: 52.5606,
    longitude: -2.2597,
  },
  5: {
    title: 'Lake Annecy Fields',
    image: heroFeature3Img,
    country: 'France',
    city: 'Annecy',
    region: 'Auvergne-Rhone-Alpes',
    plotSize: '60 sqm',
    latitude: 45.8992,
    longitude: 6.1294,
  },
  6: {
    title: 'Verona Sun Gardens',
    image: heroFeature2Img,
    country: 'Italy',
    city: 'Verona',
    region: 'Veneto',
    plotSize: '30 sqm',
    latitude: 45.4384,
    longitude: 10.9916,
  },
  7: {
    title: 'Girona Terraces',
    image: heroFeature3Img,
    country: 'Spain',
    city: 'Girona',
    region: 'Catalonia',
    plotSize: '45 sqm',
    latitude: 41.9794,
    longitude: 2.8214,
  },
  8: {
    title: 'Porto Green Hills',
    image: edenbridgeImg,
    country: 'Portugal',
    city: 'Porto',
    region: 'Norte',
    plotSize: '60 sqm',
    latitude: 41.1579,
    longitude: -8.6291,
  },
  9: {
    title: 'Utrecht Canal Gardens',
    image: trysullImg,
    country: 'Netherlands',
    city: 'Utrecht',
    region: 'Utrecht',
    plotSize: '30 sqm',
    latitude: 52.0907,
    longitude: 5.1214,
  },
  10: {
    title: 'Cork Countryside Plots',
    image: fieldImg,
    country: 'Ireland',
    city: 'Cork',
    region: 'Munster',
    plotSize: '45 sqm',
    latitude: 51.8985,
    longitude: -8.4756,
  },
  11: {
    title: 'Basel Riverside Acres',
    image: heroFeature1Img,
    country: 'Switzerland',
    city: 'Basel',
    region: 'Basel-Stadt',
    plotSize: '60 sqm',
    latitude: 47.5596,
    longitude: 7.5886,
  },
  12: {
    title: 'Graz Alpine Meadows',
    image: waldbergheimImg,
    country: 'Austria',
    city: 'Graz',
    region: 'Styria',
    plotSize: '30 sqm',
    latitude: 47.0707,
    longitude: 15.4395,
  },
};

export const defaultLocationMeta = {
  title: '',
  image: '',
  city: 'Unknown',
  country: 'Unknown',
  region: '',
  plotSize: '30 sqm',
  latitude: 0,
  longitude: 0,
};

export function getLocationMeta(id) {
  return locationsMeta[id] || defaultLocationMeta;
}
