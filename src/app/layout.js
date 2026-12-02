import '@/app/globals.css';
import ClientLayout from './ClientLayout';
import { createMetadata } from '@/seo/metadata';

export const metadata = createMetadata({
    title: 'Freight Forwarding, Customs Clearance & Global Logistics',
    description: 'LynkToday Freight & Logistics supports import customs clearance, export customs clearance, trade documentation, air freight, sea freight and inland transportation for businesses moving goods across borders.',
    path: '/'
});

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body><ClientLayout>{children}</ClientLayout></body>
        </html>
    );
}
