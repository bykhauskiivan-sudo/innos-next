'use client';

import { useState } from 'react';
import ProductCard from '@/components/catalog/ProductCard';
import FadeIn from '@/components/ui/FadeIn';
import styles from './CatalogClient.module.css';

export default function CatalogClient({ initialData, categories }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredData = activeCategory === 'all' 
    ? initialData 
    : initialData.filter(item => item.category === activeCategory);

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <FadeIn delay={0.2} y={10}>
          <h3 className={styles.sidebarTitle}>Фильтр категорий</h3>
          <ul className={styles.categoryList}>
            {categories.map(cat => (
              <li key={cat.id}>
                <button 
                  className={`${styles.catBtn} ${activeCategory === cat.id ? styles.active : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </FadeIn>
      </aside>

      <div className={styles.grid}>
        {filteredData.map((item, index) => (
          <FadeIn key={item.id} delay={0.2 + (index * 0.1)}>
            <ProductCard item={item} />
          </FadeIn>
        ))}
        {filteredData.length === 0 && (
          <FadeIn delay={0.2}>
            <div className={styles.empty}>В этой категории пока нет моделей оборудования.</div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}
