import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { divIcon } from 'leaflet';
import { useGetProjectsQuery } from '@/services/baseApi';
import {
  resetFilters,
  selectCategories,
  selectSearchQuery,
  selectSelectedCategory,
  selectSelectedProjectId,
  selectSortBy,
  selectVisibleProjects,
  setSearchQuery,
  setSelectedCategory,
  setSelectedProjectId,
  setSortBy,
} from '@/features/projects/projectsSlice';
import { ALL_CATEGORIES, SORT_OPTIONS, getSortLabel } from '@/features/projects/projectFilters';
import { useClickOutside } from '@/hooks/useClickOutside';
import styles from './LocationsPage.module.css';

// Стартовый вид карты — центр Европы, чтобы были видны все участки.
const DEFAULT_CENTER = [50.5, 5.5];
const DEFAULT_ZOOM = 5;
const FOCUS_ZOOM = 7;

// Кастомные иконки маркеров: белая "капля" с тёмной обводкой; выбранная — зелёная.
function createPinIcon(isSelected) {
  return divIcon({
    className: 'location-pin-wrapper',
    html: `
      <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.16 0 0 7.16 0 16c0 11.2 14.2 22.6 14.8 23.1a1.9 1.9 0 0 0 2.4 0C17.8 38.6 32 27.2 32 16 32 7.16 24.84 0 16 0Z"
              fill="${isSelected ? '#68d017' : '#ffffff'}" stroke="${isSelected ? '#3d8a0d' : '#353640'}" stroke-width="2"/>
        <circle cx="16" cy="16" r="6" fill="${isSelected ? '#ffffff' : '#353640'}"/>
      </svg>
    `,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -38],
  });
}

// Управляет камерой карты: плавно летит к выбранному проекту.
function MapController({ selectedProject }) {
  const map = useMap();

  useEffect(() => {
    if (!selectedProject) return;
    map.flyTo([selectedProject.latitude, selectedProject.longitude], FOCUS_ZOOM, {
      duration: 0.8,
    });
  }, [map, selectedProject]);

  return null;
}

function LocationsPage() {
  const dispatch = useDispatch();
  const { isLoading, isError, refetch } = useGetProjectsQuery();

  const searchQuery = useSelector(selectSearchQuery);
  const selectedCategory = useSelector(selectSelectedCategory);
  const sortBy = useSelector(selectSortBy);
  const selectedProjectId = useSelector(selectSelectedProjectId);
  const visibleProjects = useSelector(selectVisibleProjects);
  const categories = useSelector(selectCategories);

  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const sortRef = useRef(null);
  const filterRef = useRef(null);
  const listRef = useRef(null);
  const cardRefs = useRef({});

  const handleCloseSort = useCallback(() => setSortOpen(false), []);
  const handleCloseFilter = useCallback(() => setFilterOpen(false), []);
  useClickOutside(sortRef, handleCloseSort, sortOpen);
  useClickOutside(filterRef, handleCloseFilter, filterOpen);

  const selectedProject = useMemo(
    () => visibleProjects.find((project) => project.id === selectedProjectId) || null,
    [visibleProjects, selectedProjectId]
  );

  // Клик по маркеру: выделяем карточку и плавно прокручиваем список к ней.
  useEffect(() => {
    if (selectedProjectId == null) return;

    const card = cardRefs.current[selectedProjectId];
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedProjectId]);

  // Иконки маркеров создаём один раз, выбранная — зелёная.
  const defaultIcon = useMemo(() => createPinIcon(false), []);
  const selectedIcon = useMemo(() => createPinIcon(true), []);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== ALL_CATEGORIES || sortBy !== 'all';

  const handleResetFilters = () => {
    dispatch(resetFilters());
    setFilterOpen(false);
    setSortOpen(false);
  };

  const renderCatalog = () => {
    if (isLoading) {
      return (
        <div className={styles.stateBox} role="status" aria-live="polite">
          <span className={styles.spinner} aria-hidden="true" />
          <p className={styles.stateTitle}>Loading locations...</p>
          <p className={styles.stateText}>We are fetching the latest fields for you.</p>
        </div>
      );
    }

    if (isError) {
      return (
        <div className={styles.stateBox} role="alert">
          <span className={styles.stateIcon} aria-hidden="true">
            !
          </span>
          <p className={styles.stateTitle}>Something went wrong</p>
          <p className={styles.stateText}>
            We could not load the locations. Please check your connection and try again.
          </p>
          <button type="button" className={styles.primaryButton} onClick={() => refetch()}>
            Try again
          </button>
        </div>
      );
    }

    if (visibleProjects.length === 0) {
      return (
        <div className={styles.stateBox}>
          <span className={styles.emptyGlyph} aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="28" cy="28" r="18" stroke="#9c9c9c" strokeWidth="4" />
              <path d="M42 42L56 56" stroke="#9c9c9c" strokeWidth="4" strokeLinecap="round" />
              <path d="M21 28h14" stroke="#68d017" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
          <p className={styles.stateTitle}>Nothing found</p>
          <p className={styles.stateText}>
            No fields match your search or filter. Try different keywords or reset the filters.
          </p>
          <button type="button" className={styles.primaryButton} onClick={handleResetFilters}>
            Reset filters
          </button>
        </div>
      );
    }

    return (
      <div className={styles.cardsScroll} ref={listRef}>
        <ul className={styles.cardsList}>
          {visibleProjects.map((project) => {
            const isSelected = project.id === selectedProjectId;

            return (
              <li key={project.id}>
                <article
                  ref={(node) => {
                    cardRefs.current[project.id] = node;
                  }}
                  className={`${styles.card} ${isSelected ? styles.cardSelected : ''}`}
                  onClick={() => dispatch(setSelectedProjectId(project.id))}
                >
                  <img src={project.image} alt={project.title} className={styles.cardImage} />
                  <div className={styles.cardBody}>
                    <div className={styles.cardInfo}>
                      <h2 className={styles.cardTitle}>{project.title}</h2>
                      <p className={styles.cardCountry}>{project.country}</p>
                    </div>
                    <Link
                      to={`/projects/${project.id}`}
                      className={styles.shopButton}
                      onClick={(event) => event.stopPropagation()}
                    >
                      Shop
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Locations</h1>

      <form
        className={styles.searchBar}
        onSubmit={(event) => event.preventDefault()}
        role="search"
      >
        <svg
          className={styles.searchIcon}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="6.5" stroke="#353640" strokeWidth="2" />
          <path d="M15.5 15.5L21 21" stroke="#353640" strokeWidth="2" strokeLinecap="round" />
        </svg>

        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search by city, country, village places"
          value={searchQuery}
          onChange={(event) => dispatch(setSearchQuery(event.target.value))}
          aria-label="Search by city, country, village places"
        />

        {searchQuery && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => dispatch(setSearchQuery(''))}
            aria-label="Clear search"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="#9c9c9c"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}

        <button type="submit" className={styles.searchButton}>
          Search
        </button>
      </form>

      <div className={styles.content}>
        <div className={styles.leftColumn}>
          <div className={styles.toolbar}>
            <div className={styles.sortBlock} ref={sortRef}>
              <button
                type="button"
                className={styles.sortButton}
                onClick={() => {
                  setSortOpen((prev) => !prev);
                  setFilterOpen(false);
                }}
                aria-haspopup="listbox"
                aria-expanded={sortOpen}
              >
                <span className={styles.sortLabel}>Sort by</span>
                <span className={styles.sortValue}>{getSortLabel(sortBy)}</span>
                <svg
                  className={`${styles.sortArrow} ${sortOpen ? styles.sortArrowOpen : ''}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="#000000"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {sortOpen && (
                <ul className={styles.dropdown} role="listbox" aria-label="Sort projects">
                  {SORT_OPTIONS.map((option) => (
                    <li key={option.value}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={sortBy === option.value}
                        className={`${styles.dropdownItem} ${
                          sortBy === option.value ? styles.dropdownItemActive : ''
                        }`}
                        onClick={() => {
                          dispatch(setSortBy(option.value));
                          setSortOpen(false);
                        }}
                      >
                        {option.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={styles.filterBlock} ref={filterRef}>
              <button
                type="button"
                className={`${styles.filterButton} ${
                  selectedCategory !== ALL_CATEGORIES ? styles.filterButtonActive : ''
                }`}
                onClick={() => {
                  setFilterOpen((prev) => !prev);
                  setSortOpen(false);
                }}
                aria-haspopup="listbox"
                aria-expanded={filterOpen}
              >
                <span>Filter</span>
                <svg
                  className={styles.filterIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 6h16M7 12h10M10 18h4"
                    stroke="#000000"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {filterOpen && (
                <div className={styles.filterPanel}>
                  <p className={styles.filterPanelTitle}>Category</p>
                  <ul className={styles.filterList} role="listbox" aria-label="Filter by category">
                    {categories.map((category) => (
                      <li key={category}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={selectedCategory === category}
                          className={`${styles.filterOption} ${
                            selectedCategory === category ? styles.filterOptionActive : ''
                          }`}
                          onClick={() => {
                            dispatch(setSelectedCategory(category));
                            setFilterOpen(false);
                          }}
                        >
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={styles.resetButton}
                    onClick={handleResetFilters}
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {renderCatalog()}
        </div>

        <div className={styles.mapColumn}>
          <MapContainer
            center={DEFAULT_CENTER}
            zoom={DEFAULT_ZOOM}
            scrollWheelZoom
            className={styles.map}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapController selectedProject={selectedProject} />

            {!isLoading &&
              visibleProjects.map((project) => {
                const isSelected = project.id === selectedProjectId;

                return (
                  <Marker
                    key={project.id}
                    position={[project.latitude, project.longitude]}
                    icon={isSelected ? selectedIcon : defaultIcon}
                    zIndexOffset={isSelected ? 1000 : 0}
                    eventHandlers={{
                      click: () => dispatch(setSelectedProjectId(project.id)),
                    }}
                  >
                    <Popup>
                      <strong>{project.title}</strong>
                      <br />
                      {project.city}, {project.country}
                    </Popup>
                  </Marker>
                );
              })}
          </MapContainer>
        </div>
      </div>
    </section>
  );
}

export default LocationsPage;
