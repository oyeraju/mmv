import styles from './Footer.module.css';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <h3>MMV Computer Academy</h3>
                        <p>
                            MKCL's Authorized Satellite Learning Center. Empowering students with future-ready skills.
                        </p>
                        <div style={{ display: 'flex', gap: '0.5rem', color: 'var(--muted-foreground)' }}>
                            <MapPin size={20} />
                            <span>152, Nandanvan, Nagpur-24</span>
                        </div>
                    </div>

                    <div className={styles.column}>
                        <h4>Quick Links</h4>
                        <ul className={styles.list}>
                            <li><a href="#courses">All Courses</a></li>
                            <li><a href="#features">Facilities</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Contact Us</h4>
                        <ul className={styles.list}>
                            <li>
                                <a href="tel:9511796583" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <Phone size={18} /> 9511796583
                                </a>
                            </li>
                            <li>
                                <a href="tel:7666009145" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <Phone size={18} /> 7666009145
                                </a>
                            </li>
                            {/* Added based on ad content */}
                            <li>
                                <a href="tel:9372717636" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <Phone size={18} /> 9372717636
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.copyright}>
                    © {new Date().getFullYear()} MMV Computer Academy. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
