import Link from 'next/link';
import styles from './Header.module.css';
import { Monitor } from 'lucide-react';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.nav}`}>
        <Link href="/" className={styles.logo}>
          <Monitor size={32} />
          <span>MMV Academy</span>
        </Link>
        
        <nav className={styles.links}>
          <Link href="#courses" className={styles.link}>Courses</Link>
          <Link href="#features" className={styles.link}>Features</Link>
          <Link href="#contact" className={styles.link}>Contact</Link>
        </nav>

        <Link href="#contact" className={`btn btn-primary ${styles.cta_desktop}`}>
          Enroll Now
        </Link>
      </div>
    </header>
  );
}
