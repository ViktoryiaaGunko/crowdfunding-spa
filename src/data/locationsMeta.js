// Метаданные локаций для первых 12 проектов (id 1..12).
// DummyJSON отдаёт только товары, поэтому город, страна, регион,
// размер участка и координаты добавляются на клиенте по id проекта.

export const locationsMeta = {
  1: {
    city: 'Edenbridge',
    country: 'United Kingdom',
    region: 'Kent',
    plotSize: '60 sqm',
    latitude: 51.3905,
    longitude: 0.0652,
  },
  2: {
    city: 'Trysull',
    country: 'United Kingdom',
    region: 'Staffordshire',
    plotSize: '30 sqm',
    latitude: 52.5606,
    longitude: -2.2597,
  },
  3: {
    city: 'Waldbergheim',
    country: 'Germany',
    region: 'Hesse',
    plotSize: '60 sqm',
    latitude: 50.0511,
    longitude: 8.5786,
  },
  4: {
    city: 'Namur',
    country: 'Belgium',
    region: 'Wallonia',
    plotSize: '45 sqm',
    latitude: 50.4669,
    longitude: 4.8675,
  },
  5: {
    city: 'Annecy',
    country: 'France',
    region: 'Auvergne-Rhone-Alpes',
    plotSize: '60 sqm',
    latitude: 45.8992,
    longitude: 6.1294,
  },
  6: {
    city: 'Verona',
    country: 'Italy',
    region: 'Veneto',
    plotSize: '30 sqm',
    latitude: 45.4384,
    longitude: 10.9916,
  },
  7: {
    city: 'Girona',
    country: 'Spain',
    region: 'Catalonia',
    plotSize: '45 sqm',
    latitude: 41.9794,
    longitude: 2.8214,
  },
  8: {
    city: 'Porto',
    country: 'Portugal',
    region: 'Norte',
    plotSize: '60 sqm',
    latitude: 41.1579,
    longitude: -8.6291,
  },
  9: {
    city: 'Utrecht',
    country: 'Netherlands',
    region: 'Utrecht',
    plotSize: '30 sqm',
    latitude: 52.0907,
    longitude: 5.1214,
  },
  10: {
    city: 'Cork',
    country: 'Ireland',
    region: 'Munster',
    plotSize: '45 sqm',
    latitude: 51.8985,
    longitude: -8.4756,
  },
  11: {
    city: 'Basel',
    country: 'Switzerland',
    region: 'Basel-Stadt',
    plotSize: '60 sqm',
    latitude: 47.5596,
    longitude: 7.5886,
  },
  12: {
    city: 'Graz',
    country: 'Austria',
    region: 'Styria',
    plotSize: '30 sqm',
    latitude: 47.0707,
    longitude: 15.4395,
  },
};

export const defaultLocationMeta = {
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
