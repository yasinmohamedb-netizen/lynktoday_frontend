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
            <a className="whatsappFloat" href="https://wa.me/916369223136?text=Hi%2C%20I%20have%20an%20enquiry" target="_blank" rel="noopener noreferrer" aria-label="Chat with LynkToday on WhatsApp">◉ <span>WhatsApp</span></a>
        </AuthModalProvider>
    );
}
