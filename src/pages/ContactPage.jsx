import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { useSeo } from '../hooks/useSeo';
import './ContactPage.css';

export default function ContactPage() {
  useSeo({
    title: 'Contact Us | ASAP Holidays',
    description: 'Reach ASAP Holidays travel specialists for custom holiday quotes, group travel, and visa guidance.',
  });

  return (
    <div className="contact-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>
          <h1>Contact ASAP Holidays</h1>
          <p>
            Have a specific travel window, multi-generational family group, or honeymoon idea? Send us your notes below.
          </p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container contact-grid">
          <div className="contact-info-col">
            <h2>Travel Concierge Desk</h2>
            <p>
              All contact enquiries are logged directly to our advisor desk so you receive a tailored route &amp; live rate check.
            </p>
            <div className="contact-cards">
              <div className="contact-card">
                <Phone size={18} />
                <div>
                  <strong>Phone &amp; WhatsApp Desk</strong>
                  <span>+91 98200 12345 (Sample Contact)</span>
                </div>
              </div>
              <div className="contact-card">
                <Mail size={18} />
                <div>
                  <strong>Email Planning Team</strong>
                  <span>hello@asapholidays.example.com</span>
                </div>
              </div>
              <div className="contact-card">
                <Clock size={18} />
                <div>
                  <strong>Advisor Hours</strong>
                  <span>Mon – Sat · 9:30 AM to 8:00 PM IST</span>
                </div>
              </div>
              <div className="contact-card">
                <MapPin size={18} />
                <div>
                  <strong>Regional Desks</strong>
                  <span>Bengaluru · Mumbai · New Delhi</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-col">
            <EnquiryForm
              source="contact"
              heading="Send Us an Enquiry"
              subtitle="We reply with sample day-wise options and live inventory checks."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
