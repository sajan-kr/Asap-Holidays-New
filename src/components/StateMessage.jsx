import { AlertCircle, Compass, RefreshCw } from 'lucide-react';
import './StateMessage.css';

export function LoadingGrid({ count = 6 }) {
  return (
    <div className="state-skeleton-grid" aria-busy="true" aria-label="Loading travel packages">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="state-skeleton-card">
          <div className="state-skeleton-media" />
          <div className="state-skeleton-body">
            <div className="state-skeleton-line state-skeleton-line--short" />
            <div className="state-skeleton-line" />
            <div className="state-skeleton-line state-skeleton-line--mid" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="state-box">
      <div className="state-box-icon">
        <Compass size={26} strokeWidth={1.75} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="asap-btn asap-btn--outline asap-btn--sm" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-box state-box--error" role="alert">
      <div className="state-box-icon state-box-icon--error">
        <AlertCircle size={26} strokeWidth={1.75} />
      </div>
      <h3>Something went wrong</h3>
      <p>{message || 'We could not load this travel data right now.'}</p>
      {onRetry && (
        <button type="button" className="asap-btn asap-btn--primary asap-btn--sm" onClick={onRetry}>
          <RefreshCw size={14} />
          Try Again
        </button>
      )}
    </div>
  );
}
