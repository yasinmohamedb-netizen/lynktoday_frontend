'use client';

import Link from 'next/link';

const services = [
    ['Import Customs Clearance', '/import-customs-clearance'],
    ['Export Customs Clearance', '/export-customs-clearance'],
    ['Import & Export Documentation', '/documentation'],
    ['Air Freight', '/air-freight'],
    ['Sea Freight', '/sea-freight'],
    ['Inland Transportation', '/inland-transportation']
];

export default function SiteFooter() {
    return (
        <footer className="siteFooter">
            <div className="footerMain">
                <div className="footerBrand">
                    <Link href="/" className="footerLogo"><span>Lynk</span><b>Today</b></Link>
                    <p>Your partner in import, export and global logistics solutions.</p>
                    <a href="mailto:lynktodayinfo@gmail.com">lynktodayinfo@gmail.com</a>
                </div>
                <div className="footerColumn">
                    <h3>Quick Links</h3>
                    <Link href="/">Home</Link><Link href="/about">About Us</Link><Link href="/services">Our Services</Link><Link href="/contact">Contact Us</Link>
                </div>
                <div className="footerColumn">
                    <h3>Our Services</h3>
                    {services.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
                </div>
                <div className="footerColumn">
                    <h3>Trade Resources</h3>
                    <Link href="/documentation">Documentation</Link><Link href="/hs-codes">HS Codes</Link><Link href="/global-trade-directory">Trade Directory</Link><Link href="/post-your-query">Post Your Query</Link>
                    <Link href="/request-a-quote">Request a Freight Quote</Link>
                </div>
            </div>
            <div className="footerBottom">
                <span>© 2026 LynkToday Freight &amp; Logistics. All rights reserved.</span>
                <div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms &amp; Conditions</Link><Link href="/sitemap">Sitemap</Link></div>
            </div>
        </footer>
    );
}
