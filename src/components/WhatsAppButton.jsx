import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle, Send, X } from 'lucide-react';
import { useTravelData } from '../context/TravelDataContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const { whatsappNumber } = useTravelData();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const isPkgDetail = pathname.startsWith('/packages/');

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !destination.trim()) {
      showToast('Please enter your name, phone, and preferred destination.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await api.submitEnquiry({
        source: 'whatsapp',
        name: name.trim(),
        email: 'whatsapp-enquiry@asapholidays.local',
        phone: phone.trim(),
        destination: destination.trim(),
        notes: 'Submitted via floating WhatsApp callback widget.',
      });
      showToast('Enquiry saved! Opening WhatsApp chat summary.', 'success');
      const msg = encodeURIComponent(
        `Hi ASAP Holidays, I am ${name.trim()} (${phone.trim()}). I would like to plan a holiday to ${destination.trim()}.`
      );
      setOpen(false);
      setName('');
      setPhone('');
      setDestination('');
      const waLink = `https://wa.me/${whatsappNumber}?text=${msg}`;
      const a = document.createElement('a');
      a.href = waLink;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
    } catch (err) {
      showToast(err.message || 'Could not log WhatsApp enquiry.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`wa-widget ${isPkgDetail ? 'is-pkg-detail' : ''}`}>
      {open && (
        <div className="wa-popover" role="dialog" aria-label="WhatsApp Travel Concierge">
          <div className="wa-popover-header">
            <div>
              <strong>ASAP Holidays Concierge</strong>
              <small>Quick callback &amp; WhatsApp enquiry</small>
            </div>
            <button
              type="button"
              className="wa-close-btn"
              aria-label="Close WhatsApp enquiry box"
              onClick={() => setOpen(false)}
            >
              <X size={16} />
            </button>
          </div>
          <form className="wa-popover-form" onSubmit={handleQuickSubmit}>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="tel"
              placeholder="WhatsApp number (+91...)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Destination (e.g. Bali, Maldives)"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
            />
            <button type="submit" className="wa-submit-btn" disabled={submitting}>
              <Send size={14} />
              {submitting ? 'Saving...' : 'Start WhatsApp Chat'}
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="wa-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open WhatsApp holiday enquiry"
      >
        <MessageCircle size={20} />
        <span className="wa-fab-label">WhatsApp</span>
      </button>
    </div>
  );
}
