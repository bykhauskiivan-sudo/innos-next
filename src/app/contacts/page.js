import styles from './page.module.css';
import FadeIn from "@/components/ui/FadeIn";

export const metadata = {
  title: 'Контакты | INNOS',
  description: 'Свяжитесь с нами. Телефоны, почта, адрес производства INNOS в г. Химки.',
};

export default function ContactsPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.hero}>
          <FadeIn delay={0.1}>
            <h1 className={styles.title}>Контакты</h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className={styles.desc}>
              Свяжитесь с нами удобным для вас способом. Наши специалисты помогут в выборе оборудования, ответят на технические вопросы и предложат оптимальное решение для вашего производства.
            </p>
          </FadeIn>
        </div>

        <div className={styles.grid}>
          <FadeIn delay={0.1}>
            <div className={styles.card}>
               <h3 className={styles.cardTitle}>Отдел продаж</h3>
               <a href="tel:+79260116335" className={styles.cardLink}>+7 926 011-63-35</a>
               <a href="mailto:sales@stanki-innos.ru" className={styles.cardSub}>sales@stanki-innos.ru</a>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className={styles.card}>
               <h3 className={styles.cardTitle}>Отдел сервиса</h3>
               <a href="tel:+79040032211" className={styles.cardLink}>+7 904 003-22-11</a>
               <a href="mailto:service@stanki-innos.ru" className={styles.cardSub}>service@stanki-innos.ru</a>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className={styles.card}>
               <h3 className={styles.cardTitle}>Инжиниринг</h3>
               <a href="tel:+79157213977" className={styles.cardLink}>+7 915 721-39-77</a>
               <a href="mailto:tech@stanki-innos.ru" className={styles.cardSub}>tech@stanki-innos.ru</a>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className={styles.card}>
               <h3 className={styles.cardTitle}>Общий номер</h3>
               <a href="tel:+74959407880" className={styles.cardLink}>+7 495 940-78-80</a>
               <a href="mailto:info@stanki-innos.ru" className={styles.cardSub}>info@stanki-innos.ru</a>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} y={30}>
          <div className={styles.addressBlock}>
            <div className={styles.addressInfo}>
              <h2 className={styles.h2}>Производство и офис</h2>
              <p className={styles.address}>Россия, Московская область,<br/>г. Химки, ул. Бурденко, д. 1</p>
            </div>
            <div className={styles.mapPlaceholder}>
              Тут будет интерактивная карта производства
            </div>
          </div>
        </FadeIn>
      </div>
    </main>
  );
}
