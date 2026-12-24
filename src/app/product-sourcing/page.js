import Link from 'next/link';
import EnquiryForm from '@/components/marketing/EnquiryForm';
import { createMetadata } from '@/seo/metadata';
import styles from '../trade-pages.module.css';

export const metadata = createMetadata({
    title: 'Source Products from India | Indian Supplier Sourcing',
    description: 'International buyers can contact LynkToday to identify Indian manufacturers, source products, request supplier quotations and coordinate export requirements.',
    path: '/product-sourcing'
});

export default function ProductSourcingPage() {
    return <main className={styles.page}>
        <section className={styles.detailHero}>
            <span className={styles.eyebrow}>FOR INTERNATIONAL BUYERS</span>
            <h1>Looking to source products from India?</h1>
            <p>Share your product specifications and purchasing requirement. We help identify relevant Indian manufacturers and coordinate supplier discussions.</p>
            <div className={styles.detailActions}><Link href="#sourcing-enquiry" className={styles.primaryButton}>Submit a sourcing requirement →</Link></div>
            <p className={styles.sectionNote}>Prefer WhatsApp? <a href="https://wa.me/916369223136?text=Hi%2C%20I%20have%20an%20enquiry" target="_blank" rel="noopener noreferrer">Message us at +91 63692 23136</a>.</p>
        </section>
        <section className={styles.detailBody}>
            <div><h2>One enquiry to start your supplier search.</h2><p>Whether you are looking for agricultural products, food ingredients, textiles, industrial components or other goods, LynkToday can help research potential Indian suppliers based on the information you provide.</p><p>We review the product, required quantity, specifications, destination market and relevant compliance needs before approaching potential suppliers.</p><div className={styles.detailCallout}>Supplier availability, certifications, product quality, pricing and export eligibility must be verified for each transaction. We do not represent an unverified supplier as approved.</div></div>
            <div><h2>What to include in your request</h2><ul className={styles.detailList}>{['Product name and detailed specifications','Required quantity and packaging','Destination country and delivery expectations','Required standards or certifications','Target price or preferred trade terms, if known','Expected purchasing timeline'].map(item => <li key={item}>{item}</li>)}</ul></div>
        </section>
        <section className={styles.enquiryBlock} id="sourcing-enquiry"><h2>Send your product sourcing requirement</h2><p>No account or supplier registration required. Our team will review your request and contact you.</p><EnquiryForm variant="product-sourcing" /></section>
    </main>;
}
