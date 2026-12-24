import Link from 'next/link';
import EnquiryForm from '@/components/marketing/EnquiryForm';
import { createMetadata } from '@/seo/metadata';
import styles from '../trade-pages.module.css';

export const metadata = createMetadata({
    title: 'Import Sourcing & Overseas Supplier Identification',
    description: 'LynkToday supports Indian businesses looking for overseas suppliers through import sourcing research, supplier identification and trade logistics coordination.',
    path: '/import-sourcing'
});

export default function ImportSourcingPage() {
    return <main className={styles.page}>
        <section className={styles.detailHero}>
            <span className={styles.eyebrow}>IMPORT SOURCING SUPPORT</span>
            <h1>Find overseas suppliers for your business requirements.</h1>
            <p>We help Indian businesses explore international supplier options and coordinate sourcing enquiries for products, components and industrial requirements.</p>
            <div className={styles.detailActions}><Link href="#import-enquiry" className={styles.primaryButton}>Discuss an import requirement →</Link></div>
            <p className={styles.sectionNote}>Prefer WhatsApp? <a href="https://wa.me/916369223136?text=Hi%2C%20I%20have%20an%20enquiry" target="_blank" rel="noopener noreferrer">Message us at +91 63692 23136</a>.</p>
        </section>
        <section className={styles.detailBody}>
            <div><h2>Overseas sourcing, with the details considered.</h2><p>Tell us what you need to import, the quantity, technical specifications and preferred country of origin. We can help research potential suppliers and coordinate initial discussions.</p><p>Import duties, product standards, licensing and regulatory requirements vary by product and destination. These should be checked before any purchase commitment is made.</p></div>
            <div><h2>Potential sourcing categories</h2><ul className={styles.detailList}>{['Industrial machinery and spare parts','Electrical and electronic components','Packaging materials','Engineering and production inputs','Specialty raw materials','Other business-to-business products'].map(item => <li key={item}>{item}</li>)}</ul></div>
        </section>
        <section className={styles.enquiryBlock} id="import-enquiry"><h2>Share your import requirement</h2><p>No registration is needed. Send the details and our team will review the sourcing request.</p><EnquiryForm variant="import" /></section>
    </main>;
}
