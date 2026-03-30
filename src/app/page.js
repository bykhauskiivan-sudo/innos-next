import styles from "./page.module.css";
import Link from "next/link";
import StatsBlock from "@/components/home/StatsBlock";
import DirectionsBlock from "@/components/home/DirectionsBlock";
import FadeIn from "@/components/ui/FadeIn";

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <FadeIn delay={0.1}>
            <span className={styles.label}>INNOS | СИСТЕМНАЯ ТОЧНОСТЬ</span>
          </FadeIn>
          <FadeIn delay={0.3}>
            <h1 className={styles.title}>
              ВЫСОКОТОЧНОЕ Оборудование<br />
              <span className={styles.titleAccent}>ДЛЯ ТЯЖЕЛЫХ задач.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.5}>
            <p className={styles.desc}>
              Мы не просто поставляем станки. Мы интегрируем передовые токарно-фрезерные комплексы с ЧПУ в структуру вашего предприятия. Полный цикл: от расчета технологии по чертежу до финальной пусконаладки.
            </p>
          </FadeIn>
          <FadeIn delay={0.7}>
            <div className={styles.actions}>
              <Link href="/catalog" className={styles.btnPrimary}>Выбрать оборудование</Link>
              <Link href="/engineering" className={styles.btnSecondary}>Заказать расчет технологии</Link>
            </div>
          </FadeIn>
        </div>
      </section>
      
      <StatsBlock />
      <DirectionsBlock />
    </main>
  );
}
