import Link from 'next/link';

export default function ServiceLanding({ title, intro, description, points = [], imageLabel = 'Global freight and logistics' }) {
    return (
        <main className="marketingPage">
            <section className="serviceHero">
                <div className="serviceHeroCopy">
                    <span className="eyebrow">LYNKTODAY FREIGHT &amp; LOGISTICS</span>
                    <h1>{title}</h1>
                    <p className="lead">{intro}</p>
                    <div className="heroActions"><Link className="primaryButton" href="/request-a-quote">Request a Freight Quote <span>→</span></Link><Link className="textButton" href="/contact">Talk to our team</Link></div>
                </div>
                <div className="serviceHeroVisual" role="img" aria-label={imageLabel}><span>GLOBAL<br />TRADE<br /><b>CONNECTED</b></span></div>
            </section>
            <section className="contentSection narrowSection">
                <span className="eyebrow">SERVICE OVERVIEW</span><h2>{title}</h2><p>{description}</p>
                {points.length > 0 && <div className="servicePointGrid">{points.map(point => <article key={point}><span className="pointCheck">✓</span><h3>{point}</h3></article>)}</div>}
            </section>
            <section className="serviceCta"><div><span className="eyebrow lightEyebrow">LET’S MOVE YOUR CARGO FORWARD</span><h2>Have a shipment to plan?</h2><p>Share your requirement and our team will get back to you.</p></div><Link className="lightButton" href="/request-a-quote">Request a Quote <span>→</span></Link></section>
        </main>
    );
}
