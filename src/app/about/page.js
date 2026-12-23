import { createMetadata } from '@/seo/metadata';
import Link from 'next/link';

export const metadata = createMetadata({
    title: 'About LynkToday | Export Sourcing & Global Trade',
    description: 'Learn how LynkToday supports Indian manufacturers with international buyer identification, product sourcing and export logistics coordination.',
    path: '/about'
});

export default function AboutPage() {
    return <main className="marketingPage">
        <section className="pageIntro"><span className="eyebrow">ABOUT LYNKTODAY</span><h1>Helping Indian businesses connect with global trade opportunities.</h1><p>We focus on export sourcing, international buyer connections and practical trade coordination for businesses in India and overseas.</p></section>
        <section className="contentSection narrowSection">
            <h2>Making global trade opportunities easier to pursue</h2>
            <p>For many manufacturers, reaching international buyers requires time, market research, product information, communication and follow-up. LynkToday aims to make that process more approachable by helping businesses explore potential markets and connect with relevant trade contacts.</p>
            <p>Our primary focus is supporting Indian manufacturers and suppliers with buyer identification, export market development and export opportunity coordination. We also help international buyers explore Indian suppliers and support Indian businesses with overseas sourcing enquiries.</p>
            <p>Where a requirement moves towards shipment, we can help coordinate with relevant freight, customs and transport service providers. Regulated activities such as customs representation and filing are handled by appropriately licensed Customs Brokers or authorised partners where required.</p>
            <Link href="/export-solutions" className="primaryButton">Explore our export solutions →</Link>
        </section>
    </main>;
}
