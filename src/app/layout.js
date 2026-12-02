import '@/app/globals.css';
import ClientLayout from './ClientLayout';
import SiteFooter from '@/components/marketing/SiteFooter';
import { createMetadata } from '@/seo/metadata';

export const metadata = createMetadata({
    title: 'Freight Forwarding, Customs Clearance & Global Logistics',
    description: 'LynkToday Freight & Logistics supports import customs clearance, export customs clearance, trade documentation, air freight, sea freight and inland transportation for businesses moving goods across borders.',
    path: '/'
});

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'Organization',
                            name: 'LynkToday Freight & Logistics',
                            url: 'https://www.lynktoday.com',
                            email: 'lynktodayinfo@gmail.com',
                            description: 'Import, export, customs documentation and freight forwarding coordination.'
                        })
                    }}
                />
                <ClientLayout>{children}</ClientLayout>
                <SiteFooter />
            </body>
        </html>
    );
}
