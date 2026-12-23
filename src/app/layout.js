import '@/app/globals.css';
import ClientLayout from './ClientLayout';
import { createMetadata } from '@/seo/metadata';

export const metadata = createMetadata({
    title: 'Export Sourcing, Indian Suppliers & Global Trade Solutions',
    description: 'LynkToday helps Indian manufacturers connect with international buyers, supports global buyers sourcing products from India, and coordinates export, import and trade logistics requirements.',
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
                            name: 'LynkToday',
                            url: 'https://www.lynktoday.com',
                            email: 'lynktodayinfo@gmail.com',
                            description: 'Export sourcing and trade facilitation platform helping Indian manufacturers connect with international buyers, supporting product sourcing from India and coordinating trade logistics.',
                            areaServed: 'Worldwide',
                            knowsAbout: ['Indian product exports', 'International buyer identification', 'Export market development', 'Product sourcing from India', 'Import sourcing', 'International freight coordination']
                        })
                    }}
                />
                <ClientLayout>{children}</ClientLayout>
            </body>
        </html>
    );
}
