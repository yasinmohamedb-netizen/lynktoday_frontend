import Link from 'next/link';
import styles from './trade-pages.module.css';

const exportServices = [
    { number: '01', title: 'International buyer identification', text: 'Research and identify potential importers, distributors and wholesale buyers for Indian products.' },
    { number: '02', title: 'Export market development', text: 'Explore suitable overseas markets and build a practical route to introduce your products.' },
    { number: '03', title: 'Indian manufacturer sourcing', text: 'Identify manufacturers and suppliers whose products and capabilities match buyer requirements.' },
    { number: '04', title: 'Export coordination', text: 'Coordinate quotations, commercial introductions, shipment information and logistics handovers.' }
];

const industries = ['Agricultural & food products', 'Spices & natural ingredients', 'Textiles & garments', 'Rubber & plastic products', 'Engineering components', 'Industrial materials'];

const directoryHighlights = [
    { number: '01', title: 'Customs & clearance', text: 'Find official customs portals and shipment-related resources, including ICEGATE and CBIC.' },
    { number: '02', title: 'Import, export & tariffs', text: 'Explore trade policy, tariff references and government export-support platforms.' },
    { number: '03', title: 'Product compliance', text: 'Locate relevant standards, food-safety, plant-quarantine and export-inspection authorities.' },
    { number: '04', title: 'Ports & shipping', text: 'Access official port, maritime and air-cargo information sources.' }
];

export default function HomePage() {
    return (
        <main className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.heroImage} aria-hidden="true" />
                <div className={styles.heroInner}>
                    <div className={styles.heroCopy}>
                        <span className={styles.eyebrow}>INDIA EXPORT SOURCING · GLOBAL TRADE</span>
                        <h1>Take your products beyond <em>borders.</em></h1>
                        <p className={styles.heroLead}>We help Indian manufacturers connect with international buyers, explore export markets and coordinate the steps from product sourcing to shipment.</p>
                        <div className={styles.actions}>
                            <Link href="/export-solutions" className={styles.primaryButton}>Explore export solutions <span>→</span></Link>
                            <Link href="/contact" className={styles.secondaryButton}>Talk to our trade team ↗</Link>
                            <a href="https://wa.me/916369223136?text=Hi%2C%20I%20have%20an%20enquiry" target="_blank" rel="noopener noreferrer" className={styles.secondaryButton}>WhatsApp: +91 63692 23136 ↗</a>
                        </div>
                        <div className={styles.heroNote}><span>EXPORT-LED APPROACH</span><i /> <span>INDIA-FOCUSED SOURCING</span><i /> <span>TRADE & LOGISTICS COORDINATION</span></div>
                    </div>
                    <aside className={styles.heroPanel}>
                        <span className={styles.panelKicker}>START A CONVERSATION</span>
                        <h2>What are you looking to do?</h2>
                        <Link href="/export-solutions" className={styles.panelLink}><span><b>I'm an Indian manufacturer</b><small>Find international buyers for my products</small></span><strong>↗</strong></Link>
                        <Link href="/product-sourcing" className={styles.panelLink}><span><b>I'm an international buyer</b><small>Source products from Indian suppliers</small></span><strong>↗</strong></Link>
                        <Link href="/import-sourcing" className={styles.panelLink}><span><b>I need to source from overseas</b><small>Discuss an import sourcing requirement</small></span><strong>↗</strong></Link>
                        <p>No account or supplier registration required. Share your requirement directly with our team.</p>
                    </aside>
                </div>
            </section>

            <section className={styles.proofStrip} aria-label="LynkToday services">
                <div><b>01</b><span>Find overseas buyers</span></div>
                <div><b>02</b><span>Connect with Indian suppliers</span></div>
                <div><b>03</b><span>Coordinate export requirements</span></div>
            </section>

            <section className={styles.section} id="trade-directory">
                <div className={styles.sectionHeading}>
                    <div><span className={styles.eyebrow}>TRADE KNOWLEDGE & OFFICIAL RESOURCES</span><h2>Find useful trade resources in one directory.</h2><p>Explore curated links to customs portals, import-export authorities, tariff information, product-compliance agencies and ports. Select a country and search by keyword or category.</p></div>
                    <Link href="/global-trade-directory" className={styles.inlineLink}>Open Trade Directory →</Link>
                </div>
                <div className={styles.serviceGrid}>
                    {directoryHighlights.map(item => <article className={styles.serviceCard} key={item.number}><span className={styles.serviceNumber}>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
                </div>
                <p className={styles.sectionNote}>The directory includes official resources for India, the United States, China, Malaysia, UAE, Singapore and other markets. Always verify current requirements with the relevant authority.</p>
            </section>

            <section className={styles.section} id="export-solutions">
                <div className={styles.sectionHeading}>
                    <div><span className={styles.eyebrow}>OUR CORE FOCUS</span><h2>Export support built around your business.</h2><p>Getting an export enquiry is only the beginning. We help organise the sourcing and business-development work that moves an opportunity forward.</p></div>
                    <Link href="/export-solutions" className={styles.inlineLink}>Explore export solutions →</Link>
                </div>
                <div className={styles.serviceGrid}>
                    {exportServices.map(item => <article className={styles.serviceCard} key={item.number}><span className={styles.serviceNumber}>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
                </div>
            </section>

            <section className={styles.processSection}>
                <div className={styles.processIntro}><span className={styles.eyebrow}>HOW WE WORK</span><h2>From an export goal to a clear next step.</h2><p>Tell us what you manufacture or what you want to buy. We review the requirement and coordinate the next steps with relevant businesses and service partners.</p><Link href="/contact" className={styles.lightButton}>Discuss your requirement →</Link></div>
                <div className={styles.processSteps}>
                    {[
                        ['01', 'Understand the requirement', 'We learn about your product, target market, quantity and commercial expectations.'],
                        ['02', 'Research the opportunity', 'We identify potential buyers or suitable Indian manufacturers based on the requirement.'],
                        ['03', 'Connect the businesses', 'We coordinate introductions, product information and quotation discussions.'],
                        ['04', 'Coordinate the shipment', 'Where needed, we connect the transaction with suitable freight and logistics partners.']
                    ].map(([number, title, text]) => <article key={number}><b>{number}</b><div><h3>{title}</h3><p>{text}</p></div></article>)}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>INDUSTRIES WE CAN EXPLORE</span><h2>Connecting a range of Indian products with global demand.</h2><p>We assess each product and buyer requirement individually, including market fit, specifications and applicable export conditions.</p></div></div>
                <div className={styles.industryGrid}>{industries.map((item, index) => <div className={styles.industryItem} key={item}><span>0{index + 1}</span><b>{item}</b><i>↗</i></div>)}</div>
            </section>

            <section className={styles.buyerSection}>
                <div><span className={styles.eyebrow}>FOR INTERNATIONAL BUYERS</span><h2>Looking for products made in India?</h2><p>Share your product specifications, target quantity and destination. LynkToday can help identify relevant Indian suppliers and coordinate quotation discussions.</p><Link href="/product-sourcing" className={styles.primaryButton}>Source from India <span>→</span></Link></div>
                <div className={styles.buyerVisual}><span>INDIA</span><b>PRODUCT SOURCING</b><small>Supplier discovery · Quotations · Coordination</small></div>
            </section>

            <section className={styles.importSection}>
                <div><span className={styles.eyebrow}>ALSO SUPPORTING IMPORT REQUIREMENTS</span><h2>Need to source products from overseas?</h2><p>We also help Indian businesses explore overseas suppliers and coordinate import-related sourcing and logistics requirements.</p></div>
                <Link href="/import-sourcing" className={styles.outlineButton}>Explore import sourcing →</Link>
            </section>

            <section className={styles.finalCta}>
                <div><span className={styles.eyebrow}>LET'S DISCUSS YOUR NEXT TRADE OPPORTUNITY</span><h2>Have a product to export or a sourcing requirement?</h2><p>Tell us what you need. Our team will review your enquiry and get in touch.</p></div>
                <div className={styles.finalActions}><Link href="/contact" className={styles.lightButton}>Contact LynkToday →</Link><a href="mailto:lynktodayinfo@gmail.com">lynktodayinfo@gmail.com</a>
                    <a href="https://wa.me/916369223136?text=Hi%2C%20I%20have%20an%20enquiry" target="_blank" rel="noopener noreferrer">WhatsApp: +91 63692 23136 ↗</a></div>
            </section>
        </main>
    );
}
