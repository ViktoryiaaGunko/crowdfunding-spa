// Чистые утилиты фильтрации и сортировки каталога проектов.
// Не зависят от React и Redux — их легко тестировать и переиспользовать.

export const ALL_CATEGORIES = 'All';

export const SORT_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export function getSortLabel(sortBy) {
  const option = SORT_OPTIONS.find((item) => item.value === sortBy);
  return option ? option.label : SORT_OPTIONS[0].label;
}

// Поиск идёт по городу, стране, региону и названию участка (без учёта регистра).
function matchesSearch(project, query) {
  if (!query) return true;

  const haystack = [project.city, project.country, project.region, project.title];
  return haystack.some((value) => String(value || '').toLowerCase().includes(query));
}

function sortProjects(projects, sortBy) {
  if (sortBy === 'price-asc') {
    return [...projects].sort((a, b) => a.price - b.price);
  }

  if (sortBy === 'price-desc') {
    return [...projects].sort((a, b) => b.price - a.price);
  }

  return projects;
}

export function filterAndSortProjects(projects, { searchQuery, selectedCategory, sortBy }) {
  const query = searchQuery.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === ALL_CATEGORIES || project.category === selectedCategory;

    return matchesCategory && matchesSearch(project, query);
  });

  return sortProjects(filtered, sortBy);
}

// Уникальные категории проектов для панели фильтра ("All" + категории).
export function getProjectCategories(projects) {
  const unique = new Set();

  projects.forEach((project) => {
    if (project.category) unique.add(project.category);
  });

  return [ALL_CATEGORIES, ...Array.from(unique).sort((a, b) => a.localeCompare(b))];
}
