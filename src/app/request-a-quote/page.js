import { createMetadata } from '@/seo/metadata';
import EnquiryForm from '@/components/marketing/EnquiryForm';

export const metadata = createMetadata({
    title: 'Submit an Export, Import or Sourcing Enquiry',
    description: 'Contact LynkToday with your export, product sourcing, import sourcing or trade logistics requirement. No registration is required.',
    path: '/request-a-quote'
});

export default function RequestQuotePage() {
    return <main className="marketingPage">
        <section className="pageIntro"><span className="eyebrow">DIRECT BUSINESS ENQUIRY</span><h1>Tell us about your trade requirement.</h1><p>Share a few details about your product, sourcing need or shipment. Our team will review your enquiry and contact you with the next steps.</p></section>
        <section className="formSection">
            <div className="formIntro"><span className="eyebrow">NO REGISTRATION REQUIRED</span><h2>Start with a conversation.</h2><p>Whether you manufacture in India, want to source from Indian suppliers or need help exploring overseas suppliers, send us your requirement.</p><div className="contactAside"><b>Prefer email?</b><a href="mailto:lynktodayinfo@gmail.com">lynktodayinfo@gmail.com</a></div></div>
            <EnquiryForm variant="quote" />
        </section>
    </main>;
}
