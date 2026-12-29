import { Link } from 'react-router-dom';
import { useGetProjectsQuery } from '@/services/baseApi';
import feature1 from '@/assets/images/hero-feature-1.jpg';
import feature2 from '@/assets/images/hero-feature-2.jpg';
import feature3 from '@/assets/images/hero-feature-3.jpg';
import styles from './HomePage.module.css';

const FEATURE_CARDS = [
  {
    id: 1,
    image: feature1,
    text: 'Rent your own piece of farmland and watch your vegetables grow.',
    size: 'short',
  },
  {
    id: 2,
    image: feature2,
    text: 'Enjoy, year after year, the wonders of nature with your rented vegetable farmland (60 sqm / 30 sqm).',
    size: 'tall',
  },
  {
    id: 3,
    image: feature3,
    text: 'Grow your own piece of land, from planting seeds in the lush soil to harvesting your own vegetables.',
    size: 'tall',
  },
];

const FEATURED_COUNT = 3;

function formatPrice(price) {
  const value = Number(price);
  if (Number.isNaN(value)) return `$${price}`;
  return `$${value.toFixed(2)}`;
}

function HomePage() {
  const { data, isLoading, error, refetch } = useGetProjectsQuery();

  const featuredProjects = (data || []).slice(0, FEATURED_COUNT);

  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Rent your own field, invest in farming, and grow your own vegetables
        </h1>
        <Link to="/locations" className={styles.heroButton}>
          Let’s start
        </Link>
      </div>

      <div className={styles.features}>
        {FEATURE_CARDS.map((card) => (
          <article
            key={card.id}
            className={styles.featureCard}
            style={{ backgroundImage: `url(${card.image})` }}
          >
            <p
              className={`${styles.featurePlate} ${
                card.size === 'short' ? styles.plateShort : styles.plateTall
              }`}
            >
              {card.text}
            </p>
          </article>
        ))}
      </div>

      <div className={styles.featured}>
        <h2 className={styles.featuredTitle}>Featured Projects</h2>

        {isLoading && (
          <p className={styles.stateBox} role="status">
            Loading projects…
          </p>
        )}

        {!isLoading && error && (
          <div className={styles.stateBox} role="alert">
            <p className={styles.stateText}>Could not load projects. Please try again later.</p>
            <button type="button" className={styles.retryButton} onClick={() => refetch()}>
              Try again
            </button>
          </div>
        )}

        {!isLoading && !error && (
          <div className={styles.projectsGrid}>
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className={styles.projectCard}
              >
                <img src={project.image} alt={project.title} className={styles.projectImage} />
                <div className={styles.projectBody}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectLocation}>
                    {project.city}, {project.country}
                  </p>
                  <span className={styles.projectCategory}>{project.category}</span>
                  <p className={styles.projectPrice}>{formatPrice(project.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default HomePage;
