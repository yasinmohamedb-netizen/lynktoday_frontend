import Link from 'next/link';

const services = [
    { title: 'Import Customs Clearance', text: 'Support with import clearance coordination, document preparation and shipment release processes.', href: '/import-customs-clearance', icon: '⇢' },
    { title: 'Export Customs Clearance', text: 'Practical export documentation and customs clearance coordination for outbound cargo.', href: '/export-customs-clearance', icon: '⇠' },
    { title: 'Import & Export Documentation', text: 'Guidance with the trade documents and information commonly needed for cross-border shipments.', href: '/documentation', icon: '▤' },
    { title: 'Air Freight', text: 'Air cargo options and shipment coordination for time-sensitive international movement.', href: '/air-freight', icon: '✈' },
    { title: 'Sea Freight', text: 'Ocean freight coordination for containerised and other international cargo movements.', href: '/sea-freight', icon: '⚓' },
    { title: 'Inland Transportation', text: 'Road transport coordination connecting ports, airports, warehouses and delivery locations.', href: '/inland-transportation', icon: '▰' }
];

export default function HomePage() {
    return (
        <main>
            <section className="homeHero">
                <div className="homeHeroInner">
                    <div className="homeHeroCopy">
                        <span className="eyebrow heroEyebrow">FREIGHT FORWARDING · CUSTOMS · GLOBAL TRADE</span>
                        <h1>Your Global Trade.<br /><em>Our Logistics Expertise.</em></h1>
                        <p>Reliable coordination for import, export and freight movements — from customs documentation to air, sea and inland transportation.</p>
                        <div className="heroActions"><Link href="/request-a-quote" className="primaryButton">Request a Freight Quote <span>→</span></Link><Link href="/services" className="heroSecondary">Explore Our Services <span>↗</span></Link></div>
                        <div className="heroTrustLine"><span>IMPORT &amp; EXPORT</span><i></i><span>CUSTOMS DOCUMENTATION</span><i></i><span>FREIGHT COORDINATION</span></div>
                    </div>
                    <div className="homeHeroArt" aria-label="Cargo containers and global shipping illustration" role="img">
                        <div className="artSky"></div><div className="artSun"></div><div className="artRoute routeA"></div><div className="artRoute routeB"></div>
                        <div className="containerStack"><span></span><span></span><span></span><span></span></div>
                        <div className="shipShape"><div className="shipDeck"></div><div className="shipHull"></div></div>
                        <div className="artCaption"><b>CONNECTED LOGISTICS</b><small>Moving trade with clarity</small></div>
                    </div>
                </div>
                <div className="heroBottomBand"><div><strong>01</strong><span>Customs clearance support</span></div><div><strong>02</strong><span>Freight movement coordination</span></div><div><strong>03</strong><span>Trade documentation assistance</span></div></div>
            </section>
            <section className="contentSection servicesSection" id="services">
                <div className="sectionHeading"><div><span className="eyebrow">WHAT WE DO</span><h2>Logistics services built around your trade</h2><p>Practical support across key stages of the import and export journey.</p></div><Link className="textButton" href="/services">View all services <span>→</span></Link></div>
                <div className="serviceGrid">{services.map((service, index) => <article className={index < 2 ? 'serviceCard serviceCardPriority' : 'serviceCard'} key={service.title}><div className="serviceCardTop"><span className="serviceIcon">{service.icon}</span><span className="serviceNumber">0{index + 1}</span></div><h3>{service.title}</h3><p>{service.text}</p><Link href={service.href}>Explore service <span>→</span></Link></article>)}</div>
            </section>
            <section className="whySection"><div className="whyVisual"><div className="whyVisualBadge">LYNKTODAY<br /><b>FREIGHT &amp; LOGISTICS</b></div><div className="whyVisualLine"></div></div><div className="whyCopy"><span className="eyebrow">A CLEARER WAY TO MOVE TRADE</span><h2>One coordinated approach to your logistics requirements.</h2><p>International shipments involve multiple documents, stakeholders and handovers. LynkToday brings a practical, communication-led approach to coordinating the details that keep trade moving.</p><ul><li>Clear communication at each stage</li><li>Documentation-focused coordination</li><li>Import, export and freight support in one place</li><li>Solutions shaped around your shipment requirements</li></ul><Link href="/about" className="textButton">Know more about LynkToday <span>→</span></Link></div></section>
            <section className="contentSection resourcesSection"><div className="sectionHeading"><div><span className="eyebrow">TRADE KNOWLEDGE &amp; RESOURCES</span><h2>Useful tools for informed trade decisions</h2><p>Explore practical information and official resources for your import and export work.</p></div></div><div className="resourceGrid"><Link href="/documentation" className="resourceCard"><span>01 / KNOWLEDGE</span><h3>Documentation</h3><p>Explore trade and logistics documents, processes and guidance.</p><b>Explore documentation ↗</b></Link><Link href="/hs-codes" className="resourceCard"><span>02 / CLASSIFICATION</span><h3>HS Codes</h3><p>Search the HS Code information available in the LynkToday directory.</p><b>Search HS Codes ↗</b></Link><Link href="/global-trade-directory" className="resourceCard"><span>03 / DIRECTORY</span><h3>Trade Directory</h3><p>Find useful customs, import-export and government trade resources.</p><b>Browse directory ↗</b></Link></div></section>
            <section className="homeCta"><div><span className="eyebrow lightEyebrow">LET’S TALK ABOUT YOUR SHIPMENT</span><h2>Have an import, export or freight requirement?</h2><p>Send us your shipment details. We’ll review your enquiry and get back to you.</p></div><div className="ctaActions"><Link href="/request-a-quote" className="lightButton">Request a Freight Quote →</Link><Link href="/post-your-query" className="ctaTextLink">Post a general query</Link></div></section>
        </main>
    );
}
