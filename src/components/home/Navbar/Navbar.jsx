'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import styles from './Navbar.module.css';

const links = [
    { href: '/', label: 'Home' },
    { href: '/export-solutions', label: 'Export Solutions' },
    { href: '/product-sourcing', label: 'Source from India' },
    { href: '/import-sourcing', label: 'Import Sourcing' },
    { href: '/global-trade-directory', label: 'Trade Directory' },
    { href: '/services', label: 'Logistics' },
    { href: '/documentation', label: 'Trade Resources' },
    { href: '/contact', label: 'Contact' }
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className={styles.navbar}>
            <div className={styles.navbarInner}>
                <Link href="/" className={styles.logo} aria-label="LynkToday global trade and export solutions home" onClick={() => setMenuOpen(false)}>
                    <span className={styles.logoMain}>Lynk</span><span className={styles.logoAccent}>Today</span>
                    <small>EXPORT &amp; TRADE SOLUTIONS</small>
                </Link>
                <button className={styles.menuToggle} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>
                    <span></span><span></span><span></span>
                </button>
                <nav className={menuOpen ? styles.navigationOpen : styles.navigation} aria-label="Main navigation">
                    {links.map(link => (
                        <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={pathname === link.href ? styles.activeNav : styles.navItem}>
                            {link.label}
                        </Link>
                    ))}
                    <Link href="/contact" onClick={() => setMenuOpen(false)} className={styles.quoteButton}>Discuss Export <span aria-hidden="true">↗</span></Link>
                    <a href="https://wa.me/916369223136?text=Hi%2C%20I%20have%20an%20enquiry" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className={styles.quoteButton}>WhatsApp</a>
                </nav>
            </div>
        </header>
    );
}
