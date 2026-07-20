import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FiHome, FiList, FiMenu, FiX, FiHeart } from 'react-icons/fi';
import styles from './AppLayout.module.css';

const navItems = [
  { label: 'Home', href: '/', icon: <FiHome size={16} /> },
  { label: 'Exercise Library', href: '/exercises', icon: <FiList size={16} /> },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.container}>
      <button className={styles.mobileToggle} onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <FiX /> : <FiMenu />}
      </button>

      {open && <div className={styles.backdrop} onClick={() => setOpen(false)} />}

      <aside className={`${styles.sidebar} ${open ? styles.sidebarOpen : ''}`}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}><FiHeart /></div>
          <span className={styles.brandName}>Flexora</span>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={router.pathname === item.href ? styles.navItemActive : styles.navItem}
              onClick={() => setOpen(false)}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.userBlock}>
          <div className={styles.userInner}>
            <img src="https://i.pravatar.cc/64?img=12" className={styles.avatar} alt="avatar" />
            <div>
              <p className={styles.userName}>Marcus Lee</p>
              <p className={styles.userSub}>Beginner</p>
            </div>
          </div>
        </div>
      </aside>

      <main className={styles.main}>{children}</main>
    </div>
  );
}