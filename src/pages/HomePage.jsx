import { Link } from 'react-router-dom';
import feature1 from '@/assets/images/hero-feature-1.jpg';
import feature2 from '@/assets/images/hero-feature-2.jpg';
import feature3 from '@/assets/images/hero-feature-3.jpg';
import styles from './HomePage.module.css';

const FEATURE_CARDS = [
  {
    id: 1,
    image: feature1,
    text: (
      <>
        Rent your own piece of farmland
        <br />
        and watch your vegetables grow.
      </>
    ),
    size: 'short',
  },
  {
    id: 2,
    image: feature2,
    text: (
      <>
        Enjoy, year after year, the wonders of nature
        <br />
        with your rented vegetable farmland
        <br />
        (60 sqm / 30 sqm).
      </>
    ),
    size: 'tall',
  },
  {
    id: 3,
    image: feature3,
    text: (
      <>
        Grow your own piece of land, from planting
        <br />
        seeds in the lush soil to harvesting your own
        <br />
        vegetables.
      </>
    ),
    size: 'tall',
  },
];

function HomePage() {
  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Rent your own field, invest in farming,
          <br />
          and grow your own vegetables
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
    </section>
  );
}

export default HomePage;
