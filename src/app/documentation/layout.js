import { createMetadata } from '@/seo/metadata';

export const metadata = createMetadata({
    title: 'Import, Export & Trade Documentation',
    description: 'Explore practical guides and document information for customs, import, export, DGFT, GST, FEMA, HS Codes, shipping, freight forwarding and international trade.',
    path: '/documentation'
});

export default function DocumentationLayout({ children }) { return children; }
