'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://lynktoday-backend.onrender.com/api/v1';
const PAGE_SIZE = 20;

export default function HSCodesPage() {
    const [items, setItems] = useState([]);
    const [query, setQuery] = useState('');
    const [submitted, setSubmitted] = useState('');
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        async function load() {
            setLoading(true);
            setError('');
            try {
                const url = submitted.trim()
                    ? `${API_BASE_URL}/hs-codes/search?q=${encodeURIComponent(submitted.trim())}&page=1&limit=${PAGE_SIZE}`
                    : `${API_BASE_URL}/hs-codes?page=${page}&limit=${PAGE_SIZE}`;
                const response = await fetch(url, { headers: { Accept: 'application/json' }, cache: 'no-store' });
                const data = await response.json();
                if (!response.ok || !data?.success) throw new Error(data?.message || 'Unable to load HS Codes.');
                if (!active) return;
                const list = Array.isArray(data.hsCodes) ? data.hsCodes : [];
                setItems(list);
                setPages(Number(data.pagination?.totalPages) || (list.length === PAGE_SIZE ? page + 1 : page));
            } catch (err) {
                if (active) { setItems([]); setError(err.message || 'Unable to load HS Codes.'); }
            } finally {
                if (active) setLoading(false);
            }
        }
        load();
        return () => { active = false; };
    }, [page, submitted]);

    function submitSearch(event) {
        event.preventDefault();
        setPage(1);
        setSubmitted(query.trim());
    }

    return (
        <main className="marketingPage">
            <section className="pageIntro">
                <span className="eyebrow">TRADE CLASSIFICATION RESOURCE</span>
                <h1>HS Code Search</h1>
                <p>Search the LynkToday HS Code directory by code, product or description. Always verify the final classification and applicable duties with the relevant authority or qualified professional.</p>
            </section>
            <section className="contentSection">
                <form onSubmit={submitSearch} className="hsSearchForm">
                    <label htmlFor="hs-search">Search HS Codes</label>
                    <div><input id="hs-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Enter an HS Code or product description" /><button className="primaryButton" type="submit">Search</button></div>
                    {submitted && <button type="button" className="hsClear" onClick={() => { setQuery(''); setSubmitted(''); setPage(1); }}>Clear search</button>}
                </form>
                {loading ? <p className="hsState">Loading HS Codes…</p> : error ? <div className="hsState"><p>{error}</p><button type="button" onClick={() => setSubmitted(value => value + ' ')}>Try again</button></div> : items.length ? <>
                    <div className="hsResultsHeading"><strong>{submitted ? 'Search results' : 'HS Code directory'}</strong><span>{items.length} shown</span></div>
                    <div className="hsResultsList">{items.map((item, index) => {
                        const code = item.hsCode || item.code || item.hscode || '';
                        const id = code || item._id || item.id;
                        return <article className="hsResultCard" key={item._id || item.id || code || index}>
                            <div><strong>{code || 'HS Code'}</strong><p>{item.description || item.productDescription || item.name || 'Product classification details'}</p>{item.chapter && <small>Chapter {item.chapter}</small>}</div>
                            {code && <Link href={`/hs-codes/${encodeURIComponent(String(code))}`}>View details →</Link>}
                        </article>;
                    })}</div>
                    {!submitted && <div className="hsPagination"><button type="button" disabled={page <= 1} onClick={() => setPage(value => value - 1)}>← Previous</button><span>Page {page} of {pages}</span><button type="button" disabled={page >= pages} onClick={() => setPage(value => value + 1)}>Next →</button></div>}
                </> : <div className="hsState"><h2>No HS Codes found</h2><p>Try another code or product keyword.</p></div>}
                <p className="hsDisclaimer">HS Code information is provided as a reference resource and may not reflect the latest tariff or regulatory updates. Confirm the correct classification before filing a customs declaration.</p>
            </section>
        </main>
    );
}
