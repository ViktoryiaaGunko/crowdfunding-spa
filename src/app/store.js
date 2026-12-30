import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/authSlice';
import projectsReducer from '@/features/projects/projectsSlice';
import { baseApi } from '@/services/baseApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    projects: projectsReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});
