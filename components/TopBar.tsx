import styles from './TopBar.module.css';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function TopBar() {
    return (
        <div className={styles.topBar}>
            <div className={`container ${styles.container}`}>
                <div className={styles.contactInfo}>
                    <a href="tel:9511796583" className={styles.item}>
                        <Phone size={14} /> <span>+91 95117 96583</span>
                    </a>
                    <a href="mailto:info@mmvaccademy.in" className={styles.item}>
                        <Mail size={14} /> <span>info@mmvcomputer.in</span>
                    </a>
                </div>
                <div className={styles.item}>
                    <MapPin size={14} /> <span>Nandanvan, Nagpur</span>
                </div>
            </div>
        </div>
    );
}
