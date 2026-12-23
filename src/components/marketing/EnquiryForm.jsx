'use client';

import { useState } from 'react';

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || 'https://lynktoday-backend.onrender.com/api/v1').replace(/\/$/, '');

const SERVICE_OPTIONS = {
    import: [
        'Import sourcing from overseas',
        'Overseas supplier identification',
        'Import product and supplier research',
        'Import documentation and logistics coordination'
    ],
    export: [
        'Find international buyers for my products',
        'Export market research and development',
        'Export coordination',
        'Export documentation support'
    ],
    'product-sourcing': [
        'Source products from India',
        'Indian manufacturer identification',
        'Supplier quotation coordination'
    ]
};

const ENQUIRER_OPTIONS = {
    import: ['Indian importer', 'Indian manufacturer / business', 'Distributor / wholesaler', 'Other business'],
    export: ['Indian manufacturer / exporter', 'Indian supplier', 'Distributor / wholesaler', 'Other business'],
    'product-sourcing': ['International buyer / importer', 'Overseas distributor / wholesaler', 'Other business']
};

const FORM_LABELS = {
    import: { category: 'Import Sourcing Enquiry', service: 'Import sourcing from overseas' },
    export: { category: 'Export Services Enquiry', service: 'Find international buyers for my products' },
    'product-sourcing': { category: 'Product Sourcing from India Enquiry', service: 'Source products from India' }
};

export default function EnquiryForm({ variant = 'query' }) {
    const isQuote = variant !== 'query';
    const scopedOptions = SERVICE_OPTIONS[variant] || [];
    const enquirerOptions = ENQUIRER_OPTIONS[variant] || [];
    const formLabels = FORM_LABELS[variant];
    const [status, setStatus] = useState({ loading: false, error: '', success: '' });

    async function handleSubmit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const payload = Object.fromEntries(data.entries());
        payload.category = formLabels?.category || (payload.category || 'General Trade & Logistics Query');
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
                    <label>How can we help? *<select name="service" required defaultValue={formLabels?.service || ''}><option value="" disabled>Select your requirement</option>{scopedOptions.map(option => <option key={option}>{option}</option>)}</select></label>
                    <label>I'm enquiring as<select name="enquirerType" defaultValue=""><option value="">Select one</option>{enquirerOptions.map(option => <option key={option}>{option}</option>)}</select></label>
                    <label>Product / commodity<input name="cargoDescription" maxLength={1500} placeholder="What product are you dealing with?" /></label>
                    <label>Required quantity<input name="quantity" maxLength={180} placeholder="Approximate quantity or volume" /></label>
                    <label>Origin / supplier location<input name="origin" maxLength={180} placeholder="City or country" /></label>
                    <label>Destination / target market<input name="destination" maxLength={180} placeholder="Country or market" /></label>
                    <label>Expected timeline<input name="readyDate" maxLength={100} placeholder="e.g. Immediately / 2 months" /></label>
                    <label>Preferred trade terms<input name="incoterms" maxLength={80} placeholder="e.g. FOB, CIF, EXW (if known)" /></label>
                    <label className="formFull">Product specifications / additional details<textarea name="additionalDetails" rows={4} maxLength={2500} placeholder="Specifications, certifications, packaging, target price or other details..." /></label>
                    <label className="formFull">Tell us about your requirement *<textarea name="message" rows={4} required maxLength={5000} placeholder="Share your requirement so our team can review it..." /></label>
                </> : <>
                    <label>Enquiry category<select name="category" defaultValue="General Trade & Logistics Query"><option>General Trade &amp; Logistics Query</option><option>Export Buyer Identification</option><option>Export Market Development</option><option>Product Sourcing from India</option><option>Import Sourcing</option><option>Freight & Logistics Coordination</option><option>Trade Documentation</option><option>HS Code Classification</option><option>Other</option></select></label>
                    <label className="formFull">Your question / message *<textarea name="message" rows={7} required maxLength={5000} placeholder="Describe your question or requirement..." /></label>
                </>}
            </div>
            <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex="-1" autoComplete="off" /></label></div>
            {status.error && <p className="formError" role="alert">{status.error}</p>}
            {status.success && <p className="formSuccess" role="status">{status.success}</p>}
            <button className="primaryButton" type="submit" disabled={status.loading}>{status.loading ? 'Sending…' : isQuote ? 'Send Enquiry' : 'Submit Your Query'} <span aria-hidden="true">→</span></button>
            <p className="formPrivacy">No account is needed. Your details will be used only to respond to this enquiry.</p>
        </form>
    );
}
