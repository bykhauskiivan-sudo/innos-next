'use client';

import styles from './DirectionsBlock.module.css';
import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';

export default function DirectionsBlock() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <FadeIn delay={0.1}>
          <div className={styles.header}>
            <h2 className={styles.title}>Наш арсенал мощности.</h2>
            <p className={styles.desc}>
              Оборудование, спроектированное для безостановочной работы 24/7. Максимальная жесткость станины. Безупречная кинематика.
            </p>
          </div>
        </FadeIn>
        
        <div className={styles.grid}>
          <FadeIn delay={0.2}>
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>Фрезерные центры с ЧПУ</h3>
                <p className={styles.cardDesc}>
                  Архитектура высокой жесткости для силовой и скоростной обработки матриц, штампов и сложных деталей авиакосмической отрасли.
                </p>
                <Link href="/catalog#milling" className={styles.cardLink}>Исследовать линейку &rarr;</Link>
              </div>
              <div className={styles.cardGlow}></div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>Токарные комплексы</h3>
                <p className={styles.cardDesc}>
                  Исключительная эргономика и мгновенное стружкоудаление. Предельная точность при серийном производстве.
                </p>
                <Link href="/catalog#lathe" className={styles.cardLink}>Характеристики серии &rarr;</Link>
              </div>
              <div className={styles.cardGlow}></div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
