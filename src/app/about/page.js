import styles from './page.module.css';
import FadeIn from "@/components/ui/FadeIn";

export const metadata = {
  title: 'О компании | INNOS',
  description: 'Российское станкостроительное предприятие INNOS с 1996 года.',
};

export default function AboutPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.hero}>
          <FadeIn delay={0.1}>
            <h1 className={styles.title}>О компании INNOS</h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className={styles.desc}>
              Российское станкостроительное предприятие, специализирующееся на производстве и поставке высокоточного металлорежущего оборудования с ЧПУ.
            </p>
          </FadeIn>
        </div>

        <div className={styles.stats}>
          <FadeIn delay={0.1}>
            <div className={styles.statItem}>
              <div className={styles.statNum}>27+</div>
              <div className={styles.statLabel}>Лет в станкостроении</div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className={styles.statItem}>
              <div className={styles.statNum}>1000+</div>
              <div className={styles.statLabel}>Отгруженных станков</div>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className={styles.statItem}>
              <div className={styles.statNum}>6000<span className={styles.small}>м²</span></div>
              <div className={styles.statLabel}>Производственных площадей</div>
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className={styles.statItem}>
              <div className={styles.statNum}>160+</div>
              <div className={styles.statLabel}>Сотрудников</div>
            </div>
          </FadeIn>
        </div>

        <div className={styles.content}>
          <FadeIn delay={0.1}>
            <div className={styles.textContent}>
              <h2 className={styles.h2}>История и опыт</h2>
              <p>Компания INNOS была основана в 1996 году с целью модернизации и выпуска современного металлорежущего оборудования. Начав с восстановления тяжёлых машинных инструментов, мы выросли в ведущего производителя станков с ЧПУ в России.</p>
              <p>Более двух с половиной десятилетий опыта в станкостроении позволили нам развить уникальные компетенции. Мы производим токарные и фрезерные станки различных размеров и конфигураций — от компактных 3-осевых обрабатывающих центров до высокопроизводительных 5-осевых систем.</p>
              <p>Ключевое преимущество INNOS заключается в полном цикле производства — от проектирования и изготовления до монтажа, пусконаладки и сервисного обслуживания 24/7.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className={styles.imageContent}>
              <div className={styles.imagePlaceholder}>Фото производства INNOS</div>
            </div>
          </FadeIn>
        </div>
      </div>
    </main>
  );
}
