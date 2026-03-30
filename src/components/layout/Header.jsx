'use client';
import Link from 'next/link';
import styles from './Header.module.css';
import { useModal } from '@/context/ModalProvider';

export default function Header() {
  const { openModal } = useModal();
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">
            <img src="/img/logo/innos-logo.png" alt="INNOS" style={{ height: "32px", width: "auto" }} />
          </Link>
        </div>
        <nav className={styles.nav}>
          <Link href="/catalog" className={styles.navLink}>Каталог</Link>
          <Link href="/about" className={styles.navLink}>О компании</Link>
          <Link href="/contacts" className={styles.navLink}>Контакты</Link>
        </nav>
        <div className={styles.contacts}>
          <button onClick={openModal} className={styles.btnSm}>Запросить КП</button>
        </div>
      </div>
    </header>
  );
}
