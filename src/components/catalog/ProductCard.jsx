import Link from 'next/link';
import styles from './ProductCard.module.css';

export default function ProductCard({ item }) {
  return (
    <Link href={`/catalog/${item.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={item.img} alt={item.name} className={styles.image} loading="lazy" />
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.type}>{item.type}</div>
          <h3 className={styles.name}>{item.name}</h3>
        </div>
        <div className={styles.featuresGrid}>
          {Object.entries(item.features).map(([key, value]) => (
            <div className={styles.featureItem} key={key}>
              <span className={styles.featureLabel}>{key}</span>
              <span className={styles.featureValue}>{value}</span>
            </div>
          ))}
        </div>
        <button className={styles.btn}>Запросить КП</button>
      </div>
    </Link>
  );
}
