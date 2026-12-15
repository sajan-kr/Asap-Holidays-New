import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';
import './LegalPage.css';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';

  useSeo({
    title: isPrivacy ? 'Privacy Policy | ASAP Holidays' : 'Terms & Conditions | ASAP Holidays',
    description: isPrivacy
      ? 'Read how ASAP Holidays collects, protects, and uses traveller enquiry data.'
      : 'Review booking request terms, sample pricing disclosures, and cancellation policies for ASAP Holidays.',
  });

  return (
    <div className="legal-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}</span>
          </div>
          <h1>{isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}</h1>
          <p>Effective Date: December 2026 · ASAP Holidays</p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container">
          <div className="legal-card">
            {isPrivacy ? (
              <>
                <h2>1. Information We Collect</h2>
                <p>
                  When you submit an enquiry, customize a holiday itinerary, or register an account on ASAP Holidays, we store only the contact details and travel preferences you voluntarily submit (such as name, email address, phone number, destination preferences, and travel dates).
                </p>
                <h2>2. How We Use Your Data</h2>
                <p>
                  Your details are used strictly to prepare travel proposals, verify hotel and airline inventory on your behalf, and display your enquiry or booking request history in your Customer Dashboard.
                </p>
                <h2>3. Authentication &amp; Credential Security</h2>
                <p>
                  Account passwords are hashed on the server using salted scrypt cryptography. Active authentication tokens are held strictly in memory and are never persisted in unencrypted browser local storage.
                </p>
                <h2>4. Enquiries &amp; Deletion Requests</h2>
                <p>
                  You may contact our concierge team at hello@asapholidays.example.com to update or remove any stored enquiry record.
                </p>
              </>
            ) : (
              <>
                <h2>1. Sample Pricing &amp; Quote Verification</h2>
                <p>
                  All package prices, hotel tiers, and custom trip estimates presented across ASAP Holidays are clearly labeled sample starting rates per person. Live airline fares, resort surcharges, and seasonal taxes are verified by an advisor prior to final invoicing.
                </p>
                <h2>2. No Automated Live Payment Capture</h2>
                <p>
                  Submitting a booking request through the platform does not charge your payment card or guarantee live airline/hotel ticketing. Confirmation occurs only after our team verifies supplier inventory and issues an official payment link.
                </p>
                <h2>3. Visas, Passports &amp; Travel Insurance</h2>
                <p>
                  Travellers are responsible for holding passports valid for at least 6 months past the return date. ASAP Holidays provides checklist guidance and supporting itinerary documents for visa applications, while embassy approval rests with issuing authorities.
                </p>
                <h2>4. Cancellations &amp; Date Changes</h2>
                <p>
                  Supplier-specific airline and resort cancellation penalties apply once live tickets and vouchers are issued and confirmed in writing.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
