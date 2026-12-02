'use client';

import Navbar from '@/components/home/Navbar/Navbar';
import SiteFooter from '@/components/marketing/SiteFooter';
import AuthModalProvider from '@/components/auth/AuthModalProvider/AuthModalProvider';
import styles from './layout.module.css';

export default function ClientLayout({ children }) {
    return (
        <AuthModalProvider>
            <div className={styles.appShellContainer}>
                <Navbar />
                <div className={styles.mainContentFrame}>{children}</div>
            </div>
            <SiteFooter />
        </AuthModalProvider>
    );
}
