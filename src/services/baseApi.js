import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getLocationMeta } from '@/data/locationsMeta';

// Преобразует товар DummyJSON в модель краудфандинг-проекта
// и обогащает его названием, фото и локацией из locationsMeta.js.
// id, description, price, category и rating остаются из ответа DummyJSON.
function mapProductToProject(product) {
  const location = getLocationMeta(product.id);

  return {
    id: product.id,
    title: location.title || product.title,
    description: product.description,
    image: location.image || product.thumbnail || product.images?.[0] || '',
    price: product.price,
    category: product.category,
    rating: product.rating,
    ...location,
  };
}

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.accessToken;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Products', 'Users', 'Carts'],
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    getProjects: builder.query({
      query: () => ({
        url: '/products?limit=12',
        method: 'GET',
      }),
      transformResponse: (response) => {
        const products = Array.isArray(response?.products) ? response.products : [];
        return products.map(mapProductToProject);
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Products', id })),
              { type: 'Products', id: 'LIST' },
            ]
          : [{ type: 'Products', id: 'LIST' }],
    }),
  }),
});

export const { useLoginMutation, useGetProjectsQuery } = baseApi;
