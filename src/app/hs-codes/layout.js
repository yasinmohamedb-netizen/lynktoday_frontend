import { createMetadata } from '@/seo/metadata';

export const metadata = createMetadata({
    title: 'HS Code Search & Product Classification',
    description: 'Search HS Codes and product classification information for import and export shipments. Use LynkToday trade resources and verify final classification with the relevant authority.',
    path: '/hs-codes'
});

export default function HSCodesLayout({ children }) { return children; }
