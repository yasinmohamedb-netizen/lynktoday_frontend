import { createMetadata } from '@/seo/metadata';
import Link from 'next/link';

export const metadata = createMetadata({
    title: 'Export Sourcing, Buyer Identification & Trade Logistics',
    description: 'Explore LynkToday export services: international buyer identification, export market development, Indian product sourcing, trade coordination and import sourcing support.',
    path: '/services'
});

const services = [
    ['International Buyer Identification', 'Research and identify potential overseas importers, distributors and wholesale buyers for Indian products.', '/export-solutions'],
    ['Export Market Development', 'Explore target markets and build a practical approach to introducing your products internationally.', '/export-solutions'],
    ['Indian Product Sourcing', 'Help international buyers identify relevant Indian manufacturers and suppliers.', '/product-sourcing'],
    ['Export Coordination', 'Coordinate supplier introductions, product information, quotations and shipment handovers.', '/export-solutions'],
    ['Import Sourcing', 'Help Indian businesses explore overseas suppliers for products and industrial requirements.', '/import-sourcing'],
    ['Trade Logistics Coordination', 'Connect import and export requirements with suitable freight, customs and transport partners.', '/services']
];

export default function ServicesPage() {
    return <main className="marketingPage">
        <section className="pageIntro"><span className="eyebrow">OUR SERVICES</span><h1>Export sourcing and trade support for businesses ready to grow.</h1><p>Our primary focus is helping Indian manufacturers explore international markets and connect with potential buyers. We also support product sourcing and logistics coordination.</p></section>
        <section className="contentSection"><div className="serviceGrid">{services.map(([title, desc, href], i) => <article className="serviceCard" key={title}><div className="serviceCardTop"><span className="serviceIcon">{['◎', '↗', '⌕', '⇄', '⇢', '▰'][i]}</span><span className="serviceNumber">0{i + 1}</span></div><h3>{title}</h3><p>{desc}</p><Link href={href}>Explore service →</Link></article>)}</div></section>
    </main>;
}
