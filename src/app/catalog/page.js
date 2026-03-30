import CatalogClient from './CatalogClient';
import { catalogData, categories } from '@/data/catalog';
import styles from './page.module.css';
import FadeIn from "@/components/ui/FadeIn";

export const metadata = {
  title: "Каталог станков с ЧПУ | INNOS",
  description: "17 моделей токарных и фрезерных станков с ЧПУ. Выбор комплектации и запрос коммерческого предложения.",
};

export default function CatalogPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <FadeIn delay={0.1}>
          <div className={styles.header}>
            <h1 className={styles.title}>Каталог оборудования</h1>
            <p className={styles.desc}>
              17 моделей станков с ЧПУ в базовой комплектации с Siemens или Fanuc. Строгое тестирование точности по стандарту ISO 230-2.
            </p>
          </div>
        </FadeIn>
        
        <CatalogClient initialData={catalogData} categories={categories} />
      </div>
    </main>
  );
}
