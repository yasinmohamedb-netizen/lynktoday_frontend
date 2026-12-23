import Link from 'next/link';
import EnquiryForm from '@/components/marketing/EnquiryForm';
import { createMetadata } from '@/seo/metadata';
import styles from '../trade-pages.module.css';

export const metadata = createMetadata({
    title: 'Export Solutions & International Buyer Identification',
    description: 'LynkToday helps Indian manufacturers find international buyers, explore export markets, connect with distributors and coordinate export opportunities.',
    path: '/export-solutions'
});

const services = [
    'International buyer and importer research',
    'Export market and country opportunity research',
    'Product positioning and supplier information coordination',
    'Buyer–manufacturer introductions',
    'Quotation and commercial discussion coordination',
    'Export documentation and logistics partner coordination'
];

export default function ExportSolutionsPage() {
    return <main className={styles.page}>
        <section className={styles.detailHero}>
            <span className={styles.eyebrow}>EXPORT SOLUTIONS FOR INDIAN BUSINESSES</span>
            <h1>Find the right international buyers for your products.</h1>
            <p>LynkToday helps Indian manufacturers and suppliers explore overseas markets, identify potential buyers and coordinate export business opportunities.</p>
            <div className={styles.detailActions}><Link href="/contact" className={styles.primaryButton}>Discuss your export goals →</Link><Link href="/product-sourcing" className={styles.secondaryButton}>Looking to buy from India? ↗</Link></div>
        </section>
        <section className={styles.detailBody}>
            <div><h2>Build your export opportunities with a clear process.</h2><p>Finding overseas customers takes more than listing a product online. It requires understanding the product, identifying suitable markets, researching potential buyers and following up with relevant commercial information.</p><p>We work with manufacturers to understand their products, capacity, specifications, certifications and target markets before researching and coordinating relevant buyer introductions.</p><div className={styles.detailCallout}>We facilitate sourcing and business introductions. Buyer interest, orders, pricing and market access are not guaranteed; each opportunity depends on product fit and buyer requirements.</div></div>
            <div><h2>How we can support your export journey</h2><ul className={styles.detailList}>{services.map(item => <li key={item}>{item}</li>)}</ul></div>
        </section>
        <section className={styles.enquiryBlock}><h2>Tell us about your product</h2><p>No registration is needed. Share your details and our team will review your export requirement.</p><EnquiryForm variant="quote" /></section>
    </main>;
}
