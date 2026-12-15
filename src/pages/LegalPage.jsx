import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';
import './LegalPage.css';

const LEGAL_META = {
  privacy: {
    title: 'Privacy Policy | ASAP Holidays',
    heading: 'Privacy Policy',
    description: 'Read how ASAP Holidays collects, protects, and uses traveller enquiry data.',
  },
  terms: {
    title: 'Terms & Conditions | ASAP Holidays',
    heading: 'Terms & Conditions',
    description:
      'Review booking request terms, sample pricing disclosures, and verification guidelines for ASAP Holidays.',
  },
  cancellation: {
    title: 'Cancellation & Refund Policy | ASAP Holidays',
    heading: 'Cancellation & Refund Policy',
    description:
      'Understand supplier-level rescheduling windows, pre-confirmation edits, and refund guidelines at ASAP Holidays.',
  },
  refund: {
    title: 'Refund Policy | ASAP Holidays',
    heading: 'Refund Policy',
    description:
      'Review supplier settlement timelines, credit notes, and refund guidelines for ASAP Holidays bookings.',
  },
  cookies: {
    title: 'Cookie Policy | ASAP Holidays',
    heading: 'Cookie & Browser Storage Policy',
    description:
      'Learn how ASAP Holidays uses local browser storage for wishlist items, search recents, and filter preferences.',
  },
};

export default function LegalPage({ type = 'privacy' }) {
  const meta = LEGAL_META[type] || LEGAL_META.privacy;

  useSeo({
    title: meta.title,
    description: meta.description,
  });

  return (
    <div className="legal-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{meta.heading}</span>
          </div>
          <h1>{meta.heading}</h1>
          <p>Effective Date: December 2026 · ASAP Holidays</p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container">
          <div className="legal-card">
            {type === 'privacy' ? (
              <>
                <h2>1. Information We Collect</h2>
                <p>
                  When you submit an enquiry, customize a holiday itinerary, subscribe to travel
                  updates, or register an account on ASAP Holidays, we store only the contact details
                  and travel preferences you voluntarily submit (such as name, email address, phone
                  number, destination preferences, and travel dates).
                </p>
                <h2>2. How We Use Your Data</h2>
                <p>
                  Your details are used strictly to prepare travel proposals, verify hotel and airline
                  inventory on your behalf, and display your enquiry or booking request history in your
                  Customer Dashboard.
                </p>
                <h2>3. Authentication &amp; Credential Security</h2>
                <p>
                  Account passwords are hashed on the server using salted scrypt cryptography. Active
                  authentication tokens are held strictly in memory and are never persisted in
                  unencrypted browser local storage.
                </p>
                <h2>4. Enquiries &amp; Deletion Requests</h2>
                <p>
                  You may contact our concierge team at hello@asapholidays.example.com to update or
                  remove any stored enquiry record.
                </p>
              </>
            ) : type === 'cancellation' || type === 'refund' ? (
              <>
                <h2>1. Zero Penalty Before Final Confirmation</h2>
                <p>
                  Submitting an itinerary customization, callback request, or preliminary booking
                  request on ASAP Holidays carries zero payment capture and zero cancellation fees
                  while our advisors verify live room and airline availability.
                </p>
                <h2>2. Confirmed Land &amp; Hotel Cancellation Tiers</h2>
                <p>
                  Once a verified written quote is confirmed and paid: cancellations requested 30+
                  days prior to departure generally attract only non-refundable supplier deposits;
                  15–29 days prior generally attract 35%–50% land retention depending on resort peak
                  windows; within 14 days of departure, supplier retention may reach 100%.
                </p>
                <h2>3. Airfare, Cruise &amp; Rail Pass Rules</h2>
                <p>
                  Airline tickets, scenic rail passes (e.g., Swiss Travel Pass, Shinkansen seats),
                  and ocean cruise berths follow each carrier’s published fare rules, which are shared
                  line-by-line before you authorize payment.
                </p>
                <h2>4. Refund Processing Timeline</h2>
                <p>
                  Approved supplier refunds are credited back to the original payment instrument
                  within 7–14 working days after airline/hotel settlement. Date changes remain subject
                  to live fare differentials.
                </p>
              </>
            ) : type === 'cookies' ? (
              <>
                <h2>1. Browser Storage &amp; Preferences</h2>
                <p>
                  ASAP Holidays uses minimal browser `localStorage` strictly to remember your saved
                  holiday wishlist, recent destination searches, and package filter selections across
                  page refreshes.
                </p>
                <h2>2. Security &amp; Session Handling</h2>
                <p>
                  Signed-in session tokens are held strictly in active application memory and are not
                  written to third-party advertising trackers or cross-site tracking cookies.
                </p>
                <h2>3. Clearing Your Preferences</h2>
                <p>
                  You can clear your saved search history directly from the search dropdown or clear
                  site storage in your browser settings at any time.
                </p>
              </>
            ) : (
              <>
                <h2>1. Sample Pricing &amp; Quote Verification</h2>
                <p>
                  All package prices, hotel tiers, and custom trip estimates presented across ASAP
                  Holidays are clearly labeled sample starting rates per person. Live airline fares,
                  resort surcharges, and seasonal taxes are verified by an advisor prior to final
                  invoicing.
                </p>
                <h2>2. No Automated Live Payment Capture</h2>
                <p>
                  Submitting a booking request through the platform does not charge your payment card
                  or guarantee live airline/hotel ticketing. Confirmation occurs only after our team
                  verifies supplier inventory and issues an official payment link.
                </p>
                <h2>3. Visas, Passports &amp; Travel Insurance</h2>
                <p>
                  Travellers are responsible for holding passports valid for at least 6 months past the
                  return date. ASAP Holidays provides checklist guidance and supporting itinerary
                  documents for visa applications, while embassy approval rests with issuing
                  authorities.
                </p>
                <h2>4. Cancellations &amp; Date Changes</h2>
                <p>
                  Supplier-specific airline and resort cancellation penalties apply once live tickets
                  and vouchers are issued and confirmed in writing. See our{' '}
                  <Link
                    to="/cancellation-policy"
                    style={{ color: 'var(--color-primary)', fontWeight: 600 }}
                  >
                    Cancellation &amp; Refund Policy
                  </Link>{' '}
                  for full details.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
