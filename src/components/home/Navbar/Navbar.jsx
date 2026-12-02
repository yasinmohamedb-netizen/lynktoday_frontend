'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import styles from './Navbar.module.css';

const links = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/documentation', label: 'Documentation' },
    { href: '/hs-codes', label: 'HS Codes' },
    { href: '/global-trade-directory', label: 'Trade Directory' },
    { href: '/post-your-query', label: 'Post Your Query' },
    { href: '/contact', label: 'Contact Us' }
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className={styles.navbar}>
            <div className={styles.navbarInner}>
                <Link href="/" className={styles.logo} aria-label="LynkToday Freight and Logistics home" onClick={() => setMenuOpen(false)}>
                    <span className={styles.logoMain}>Lynk</span><span className={styles.logoAccent}>Today</span>
                    <small>FREIGHT &amp; LOGISTICS</small>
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
                    <Link href="/request-a-quote" onClick={() => setMenuOpen(false)} className={styles.quoteButton}>Request a Quote <span aria-hidden="true">↗</span></Link>
                </nav>
            </div>
        </header>
    );
}
