'use client';

import styles from './StatsBlock.module.css';
import FadeIn from '@/components/ui/FadeIn';

export default function StatsBlock() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <FadeIn delay={0.1}>
          <div className={styles.header}>
            <span className={styles.label}>ПРОМЫШЛЕННЫЙ СТАНДАРТ</span>
            <h2 className={styles.title}>Надежность, высеченная в металле.</h2>
          </div>
        </FadeIn>
        
        <div className={styles.grid}>
          <FadeIn delay={0.2}>
            <div className={styles.statCard}>
              <div className={styles.number}>27+ ЛЕТ</div>
              <div className={styles.desc}>Технической экспертизы</div>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className={styles.statCard}>
              <div className={styles.number}>1 000+</div>
              <div className={styles.desc}>Интегрированных ЧПУ центров</div>
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className={styles.statCard}>
              <div className={styles.number}>24/7</div>
              <div className={styles.desc}>Резерв сервисной поддержки</div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
