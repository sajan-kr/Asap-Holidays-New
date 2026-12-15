import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Clock } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { formatInr } from '../services/api';
import './BookingConfirmationPage.css';

export default function BookingConfirmationPage() {
  const location = useLocation();
  const booking = location.state?.booking;
  const paymentIntegration = location.state?.paymentIntegration;

  useSeo({
    title: 'Booking Request Received | ASAP Holidays',
    description: 'Your holiday booking request has been logged for live inventory and fare verification.',
  });

  if (!booking) {
    return (
      <div className="asap-section">
        <div className="asap-container">
          <div className="confirm-card">
            <Clock size={34} />
            <h1>No Active Booking Request Found</h1>
            <p>
              Browse our holiday packages or visit your customer dashboard to review past requests.
            </p>
            <div className="confirm-actions">
              <Link to="/packages" className="asap-btn asap-btn--primary">
                Browse Packages
              </Link>
              <Link to="/dashboard" className="asap-btn asap-btn--outline">
                Customer Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="asap-section">
      <div className="asap-container">
        <div className="confirm-card">
          <CheckCircle2 size={40} className="confirm-icon-ok" />
          <div className="confirm-status-label">
            Status: {booking.status} · {booking.paymentIntegrationState}
          </div>
          <h1>Booking Request Logged</h1>
          <p>
            Reference <strong className="tabular-nums">{booking.referenceCode}</strong> has been created for{' '}
            <strong>{booking.travellerName}</strong>. No live payment was charged. An ASAP Holidays advisor will verify live hotel and flight availability before issuing a payable link.
          </p>

          <div className="confirm-grid">
            <div><small>Package</small><strong>{booking.packageTitle}</strong></div>
            <div><small>Destination</small><strong>{booking.destinationName}</strong></div>
            <div><small>Departure</small><strong>{booking.departureCity} · {booking.travelDate}</strong></div>
            <div><small>Travellers &amp; Tier</small><strong>{booking.adults} Adults, {booking.children} Children · {booking.hotelCategory}</strong></div>
            <div><small>Sample Total Estimate</small><strong className="tabular-nums">{formatInr(booking.estimatedTotalInr)}</strong></div>
            <div><small>Payment Integration Mode</small><strong>{paymentIntegration?.paymentStatus || 'Quote Only (Uncharged)'}</strong></div>
          </div>

          <div className="confirm-actions">
            <Link to="/packages" className="asap-btn asap-btn--outline">
              Explore More Packages
            </Link>
            <Link to="/dashboard" className="asap-btn asap-btn--primary">
              Go to Customer Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
