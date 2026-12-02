'use client';

import { useState } from 'react';

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || 'https://lynktoday-backend.onrender.com/api/v1').replace(/\/$/, '');

export default function EnquiryForm({ variant = 'query' }) {
    const isQuote = variant === 'quote';
    const [status, setStatus] = useState({ loading: false, error: '', success: '' });

    async function handleSubmit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const payload = Object.fromEntries(data.entries());
        payload.category = isQuote ? 'Freight Quote Request' : (payload.category || 'General Trade & Logistics Query');
        setStatus({ loading: true, error: '', success: '' });

        try {
            const response = await fetch(`${API_BASE}/public-enquiries`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to send your enquiry.');
            form.reset();
            setStatus({ loading: false, error: '', success: result.message || 'Your enquiry has been sent.' });
        } catch (error) {
            setStatus({ loading: false, error: error.message || 'Something went wrong. Please try again.', success: '' });
        }
    }

    return (
        <form className="enquiryForm" onSubmit={handleSubmit}>
            <div className="formGrid">
                <label>Full name *<input name="name" autoComplete="name" required maxLength={120} placeholder="Your full name" /></label>
                <label>Company name<input name="company" autoComplete="organization" maxLength={160} placeholder="Company (optional)" /></label>
                <label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@company.com" /></label>
                <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+91" /></label>
                {isQuote ? <>
                    <label>Service required *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Import Customs Clearance</option><option>Export Customs Clearance</option><option>Import &amp; Export Documentation</option><option>Air Freight</option><option>Sea Freight</option><option>Inland Transportation</option></select></label>
                    <label>Shipment type<select name="shipmentType" defaultValue=""><option value="">Select type</option><option>Import</option><option>Export</option><option>Domestic</option></select></label>
                    <label>Freight mode<select name="mode" defaultValue=""><option value="">Select mode</option><option>Air</option><option>Sea</option><option>Road</option><option>Not sure yet</option></select></label>
                    <label>Incoterms (if applicable)<input name="incoterms" maxLength={80} placeholder="e.g. FOB, CIF, EXW" /></label>
                    <label>Origin<input name="origin" maxLength={180} placeholder="City, port or airport" /></label>
                    <label>Destination<input name="destination" maxLength={180} placeholder="City, port or airport" /></label>
                    <label>Cargo description<input name="cargoDescription" maxLength={1500} placeholder="Commodity and packaging" /></label>
                    <label>Weight / dimensions<input name="weightDimensions" maxLength={300} placeholder="Weight, volume or dimensions" /></label>
                    <label>Expected cargo ready date<input name="readyDate" type="date" /></label>
                    <label className="formFull">Additional details<textarea name="additionalDetails" rows={4} maxLength={2500} placeholder="Share any other shipment details..." /></label>
                    <label className="formFull">Message *<textarea name="message" rows={4} required maxLength={5000} placeholder="Tell us what you need help with..." /></label>
                </> : <>
                    <label>Enquiry category<select name="category" defaultValue="General Trade & Logistics Query"><option>General Trade &amp; Logistics Query</option><option>Customs Clearance</option><option>Import / Export Documentation</option><option>HS Code Classification</option><option>Air Freight</option><option>Sea Freight</option><option>Inland Transportation</option><option>Other</option></select></label>
                    <label className="formFull">Your question / message *<textarea name="message" rows={7} required maxLength={5000} placeholder="Describe your question or requirement..." /></label>
                </>}
            </div>
            <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex="-1" autoComplete="off" /></label></div>
            {status.error && <p className="formError" role="alert">{status.error}</p>}
            {status.success && <p className="formSuccess" role="status">{status.success}</p>}
            <button className="primaryButton" type="submit" disabled={status.loading}>{status.loading ? 'Sending…' : isQuote ? 'Send Quote Request' : 'Submit Your Query'} <span aria-hidden="true">→</span></button>
            <p className="formPrivacy">Your details will be used only to respond to this enquiry.</p>
        </form>
    );
}
