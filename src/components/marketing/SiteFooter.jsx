'use client';

import Link from 'next/link';

const services = [
    ['Export Buyer Identification', '/export-solutions'],
    ['Export Market Development', '/export-solutions'],
    ['Product Sourcing from India', '/product-sourcing'],
    ['Import Sourcing', '/import-sourcing'],
    ['Freight & Logistics Coordination', '/services'],
    ['Trade Documentation', '/documentation']
];

export default function SiteFooter() {
    return (
        <footer className="siteFooter">
            <div className="footerMain">
                <div className="footerBrand">
                    <Link href="/" className="footerLogo"><span>Lynk</span><b>Today</b></Link>
                    <p>Helping Indian businesses explore global markets through export sourcing, buyer connections and trade logistics coordination.</p>
                    <div className="footerContactLinks">
                        <a href="mailto:lynktodayinfo@gmail.com">lynktodayinfo@gmail.com</a>
                        <a href="tel:+916369223136">+91 63692 23136</a>
                        <a href="https://wa.me/916369223136?text=Hi%2C%20I%20have%20an%20enquiry" target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a>
                    </div>
                </div>
                <div className="footerColumn">
                    <h3>Explore LynkToday</h3>
                    <Link href="/">Home</Link><Link href="/export-solutions">Export Solutions</Link><Link href="/product-sourcing">Source from India</Link><Link href="/import-sourcing">Import Sourcing</Link><Link href="/about">About Us</Link><Link href="/contact">Contact Us</Link>
                </div>
                <div className="footerColumn">
                    <h3>Trade Services</h3>
                    {services.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
                </div>
                <div className="footerColumn">
                    <h3>Trade Resources</h3>
                    <Link href="/documentation">Documentation</Link><Link href="/hs-codes">HS Codes</Link><Link href="/global-trade-directory">Trade Directory</Link><Link href="/post-your-query">Post Your Query</Link><Link href="/request-a-quote">Request a Quote</Link>
                </div>
            </div>
            <div className="footerBottom">
                <span>© 2026 LynkToday. All rights reserved.</span>
                <div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms &amp; Conditions</Link><Link href="/sitemap">Sitemap</Link></div>
            </div>
        </footer>
    );
}
