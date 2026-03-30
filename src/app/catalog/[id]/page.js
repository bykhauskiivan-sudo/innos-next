import { catalogData } from '@/data/catalog';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

export function generateStaticParams() {
  return catalogData.map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const machine = catalogData.find((m) => m.id === resolvedParams.id);
  if (!machine) return { title: 'Станок не найден | INNOS' };
  
  return {
    title: `${machine.name} - ${machine.type} | Каталог оборудования INNOS`,
    description: `Ознакомьтесь с характеристиками ${machine.type.toLowerCase()} с ЧПУ модели ${machine.name}. Надежное оборудование для производства.`,
  };
}

export default async function MachinePage({ params }) {
  const resolvedParams = await params;
  const machine = catalogData.find((m) => m.id === resolvedParams.id);
  
  if (!machine) {
    notFound();
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <Link href="/">Главная</Link> <span>/</span> <Link href="/catalog">Каталог</Link> <span>/</span> <span className={styles.current}>{machine.name}</span>
        </div>
        
        <div className={styles.heroLayout}>
          <div className={styles.imageCol}>
             <img src={machine.img} alt={machine.name} className={styles.image} />
          </div>
          
          <div className={styles.infoCol}>
            <div className={styles.badge}>{machine.type}</div>
            <h1 className={styles.title}>{machine.name}</h1>
            <p className={styles.desc}>
              Высокопроизводительный {machine.type.toLowerCase()} с системой ЧПУ. Спроектирован для работы в режиме 24/7. Отличное решение для серийного производства.
            </p>
            
            <div className={styles.specsBox}>
              <h3 className={styles.specsTitle}>Базовые характеристики</h3>
              <ul className={styles.specsList}>
                {Object.entries(machine.features).map(([key, value]) => (
                  <li key={key} className={styles.specItem}>
                    <span className={styles.specKey}>{key}</span>
                    <span className={styles.specValue}>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className={styles.actions}>
              <a href="mailto:info@innos-cnc.ru" className={styles.btnPrimary}>Запросить КП</a>
              <a href="tel:+74959407880" className={styles.btnOutline}>Консультация</a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
