import { createMetadata } from '@/seo/metadata';

export const metadata = createMetadata({
    title: 'Global Trade Directory | Official Customs & Trade Resources',
    description: 'Browse official customs, import-export, tariff, shipping, port and product compliance resources for international trade.',
    path: '/global-trade-directory'
});

export default function GlobalTradeDirectoryLayout({ children }) { return children; }
