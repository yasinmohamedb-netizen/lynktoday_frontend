import { createMetadata } from '@/seo/metadata';
import Link from 'next/link';

export const metadata = createMetadata({
    title: 'Contact LynkToday | Export & Product Sourcing Enquiries',
    description: 'Contact LynkToday to discuss export buyer identification, sourcing products from India, import sourcing and trade logistics coordination.',
    path: '/contact'
});

export default function ContactPage() {
    return <main className="marketingPage">
        <section className="pageIntro"><span className="eyebrow">CONTACT LYNKTODAY</span><h1>Tell us what you want to export or source.</h1><p>Whether you are an Indian manufacturer looking for overseas buyers or a business with a product sourcing requirement, our team is ready to hear from you.</p></section>
        <section className="contactCards">
            <article><span className="contactIcon">↗</span><h2>Export enquiries</h2><p>Discuss international buyer identification, export market development and manufacturer opportunities.</p><Link href="/export-solutions">Explore export support →</Link></article>
            <article><span className="contactIcon">⌕</span><h2>Product sourcing</h2><p>Looking for Indian suppliers or manufacturers? Share your product and quantity requirements.</p><Link href="/product-sourcing">Source from India →</Link></article>
            <article><span className="contactIcon">✉</span><h2>Contact our team</h2><p>Send your requirement directly. No account or registration is needed.</p><a href="mailto:lynktodayinfo@gmail.com">lynktodayinfo@gmail.com</a><br/><a href="https://wa.me/916369223136?text=Hi%2C%20I%20have%20an%20enquiry" target="_blank" rel="noopener noreferrer">WhatsApp: +91 63692 23136 →</a><br/><Link href="/request-a-quote">Submit an enquiry →</Link></article>
        </section>
    </main>;
}
