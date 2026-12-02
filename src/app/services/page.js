import { createMetadata } from '@/seo/metadata';
import Link from 'next/link';
export const metadata = createMetadata({ title: 'Freight & Logistics Services | LynkToday', description: 'Explore import customs clearance, export customs clearance, trade documentation, air freight, sea freight and inland transportation support.', path: '/services' });
const services = [
['Import Customs Clearance','Support with import clearance coordination and documentation.','/import-customs-clearance'],
['Export Customs Clearance','Export documentation and customs clearance coordination.','/export-customs-clearance'],
['Import & Export Documentation','Trade document preparation guidance and process support.','/documentation'],
['Air Freight','International air cargo options and shipment coordination.','/air-freight'],
['Sea Freight','Ocean freight coordination for international cargo.','/sea-freight'],
['Inland Transportation','Road transport coordination for domestic cargo movement.','/inland-transportation']
];
export default function ServicesPage(){return <main className="marketingPage"><section className="pageIntro"><span className="eyebrow">OUR SERVICES</span><h1>Freight and logistics support for global trade</h1><p>Explore the six core services offered by LynkToday Freight &amp; Logistics.</p></section><section className="contentSection"><div className="serviceGrid">{services.map(([title,desc,href],i)=><article className="serviceCard" key={title}><div className="serviceCardTop"><span className="serviceIcon">{['⇢','⇠','▤','✈','⚓','▰'][i]}</span><span className="serviceNumber">0{i+1}</span></div><h3>{title}</h3><p>{desc}</p><Link href={href}>Explore service →</Link></article>)}</div></section></main>}
