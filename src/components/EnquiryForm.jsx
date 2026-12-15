import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { DEPARTURE_CITIES } from '../data/staticContent';
import { api } from '../services/api';
import './EnquiryForm.css';

export default function EnquiryForm({
  defaultDestination = '',
  source = 'package',
  heading = 'Request a Custom Callback',
  subtitle = 'Share your travel dates and preferences. A specialist will verify live availability and reply with a tailored quote.',
}) {
  const { token, user } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    destination: defaultDestination,
    departureCity: 'Mumbai',
    travelDate: '',
    adults: 2,
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || form.phone.trim().length < 7 || !form.destination.trim()) {
      setError('Please enter a valid name, email address, phone number, and destination.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const data = await api.submitEnquiry(
        {
          source,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          destination: form.destination.trim(),
          departureCity: form.departureCity,
          travelDate: form.travelDate || 'Flexible',
          adults: Number(form.adults) || 2,
          notes: form.notes.trim(),
        },
        token
      );
      setSubmitted(data.enquiry);
      showToast('Enquiry submitted! Saved to ASAP Holidays desk.', 'success');
    } catch (err) {
      setError(err.message || 'Could not submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="enquiry-form-success" role="status">
        <CheckCircle2 size={28} />
        <h4>Enquiry Received</h4>
        <p>
          Thank you, <strong>{submitted.name}</strong>. Your request for{' '}
          <strong>{submitted.destination}</strong> (Ref: {submitted.id}) has been saved for
          advisor review.
        </p>
        <button
          type="button"
          className="asap-btn asap-btn--outline asap-btn--sm"
          onClick={() => setSubmitted(null)}
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      {heading && <h3 className="enquiry-form-heading">{heading}</h3>}
      {subtitle && <p className="enquiry-form-subtitle">{subtitle}</p>}

      {error && (
        <div className="enquiry-form-error" role="alert">
          {error}
        </div>
      )}

      <div className="enquiry-form-grid">
        <label className="enquiry-field">
          <span>Full Name *</span>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="e.g. Ananya Verma"
            required
          />
        </label>

        <label className="enquiry-field">
          <span>Email Address *</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="enquiry-field">
          <span>Phone / WhatsApp *</span>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 98200 12345"
            required
          />
        </label>

        <label className="enquiry-field">
          <span>Destination *</span>
          <input
            type="text"
            value={form.destination}
            onChange={(e) => handleChange('destination', e.target.value)}
            placeholder="Maldives, Bali, Kashmir..."
            required
          />
        </label>

        <label className="enquiry-field">
          <span>Departure City</span>
          <select
            value={form.departureCity}
            onChange={(e) => handleChange('departureCity', e.target.value)}
          >
            {DEPARTURE_CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>

        <label className="enquiry-field">
          <span>Preferred Travel Date</span>
          <input
            type="date"
            value={form.travelDate}
            onChange={(e) => handleChange('travelDate', e.target.value)}
          />
        </label>
      </div>

      <label className="enquiry-field">
        <span>Notes or Hotel Preferences</span>
        <textarea
          rows={3}
          value={form.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="Tell us about travellers, celebration notes, or preferred pacing..."
        />
      </label>

      <button type="submit" className="asap-btn asap-btn--primary" disabled={submitting}>
        {submitting ? 'Submitting Request...' : 'Request Custom Quote'}
      </button>
    </form>
  );
}
