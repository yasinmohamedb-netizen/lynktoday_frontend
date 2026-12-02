'use client';

import Navbar from '@/components/home/Navbar/Navbar';
import { usePathname } from 'next/navigation';
import SiteFooter from '@/components/marketing/SiteFooter';
import AuthModalProvider from '@/components/auth/AuthModalProvider/AuthModalProvider';
import styles from './layout.module.css';

export default function ClientLayout({ children }) {
    const pathname = usePathname();
    const hideFooter = pathname === '/documentation' || pathname.startsWith('/documentation/') || pathname === '/hs-codes' || pathname.startsWith('/hs-codes/');
    return (
        <AuthModalProvider>
            <div className={styles.appShellContainer}>
                <Navbar />
                <div className={styles.mainContentFrame}>{children}</div>
            </div>
            {!hideFooter && <SiteFooter />}
        </AuthModalProvider>
    );
}
