import { createSelector, createSlice } from '@reduxjs/toolkit';
import { baseApi } from '@/services/baseApi';
import {
  ALL_CATEGORIES,
  filterAndSortProjects,
  getProjectCategories,
} from '@/features/projects/projectFilters';

const initialState = {
  searchQuery: '',
  selectedCategory: ALL_CATEGORIES,
  sortBy: 'all', // 'all' | 'price-asc' | 'price-desc'
  selectedProjectId: null,
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    setSelectedProjectId(state, action) {
      state.selectedProjectId = action.payload;
    },
    resetFilters(state) {
      state.searchQuery = '';
      state.selectedCategory = ALL_CATEGORIES;
      state.sortBy = 'all';
    },
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setSelectedProjectId,
  resetFilters,
} = projectsSlice.actions;

// Базовые селекторы
export const selectProjectsFilters = (state) => state.projects;
export const selectSearchQuery = (state) => state.projects.searchQuery;
export const selectSelectedCategory = (state) => state.projects.selectedCategory;
export const selectSortBy = (state) => state.projects.sortBy;
export const selectSelectedProjectId = (state) => state.projects.selectedProjectId;

// Проекты берём из кэша RTK Query, чтобы не дублировать серверные данные в store.
const EMPTY_PROJECTS = [];
const selectAllProjects = (state) =>
  baseApi.endpoints.getProjects.select()(state).data ?? EMPTY_PROJECTS;

// Мемоизированный селектор: пересчитывает список только при изменении
// данных проектов или фильтров.
export const selectVisibleProjects = createSelector(
  [selectAllProjects, selectProjectsFilters],
  (projects, filters) => filterAndSortProjects(projects, filters)
);

export const selectCategories = createSelector([selectAllProjects], getProjectCategories);

export default projectsSlice.reducer;
