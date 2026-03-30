import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <img src="/img/logo/innos-logo.png" alt="INNOS" style={{ height: "40px", width: "auto" }} />
            </div>
            <p className={styles.desc}>
              Станкостроительная компания. Интегрируем, производим и обслуживаем металлорежущее оборудование с ЧПУ.
            </p>
          </div>
          <div className={styles.linksBlock}>
            <div className={styles.heading}>Оборудование</div>
            <Link href="/catalog#milling" className={styles.link}>Фрезерные центры</Link>
            <Link href="/catalog#lathe" className={styles.link}>Токарные станки</Link>
          </div>
          <div className={styles.linksBlock}>
            <div className={styles.heading}>Контакты</div>
            <a href="tel:+74959407880" className={styles.link}>+7 495 940-78-80</a>
            <a href="tel:+79260116335" className={styles.link}>+7 926 011-63-35</a>
            <p className={styles.address}>МО, г. Химки, ул. Бурденко, 1</p>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} INNOS. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
