import { useState } from 'react';
import { Compass } from 'lucide-react';
import './SmartImage.css';

export default function SmartImage({ src, alt, className = '', aspectRatio = '4/3', priority = false }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`smart-image-fallback ${className}`}
        style={{ aspectRatio }}
        role="img"
        aria-label={alt || 'ASAP Holidays destination view'}
      >
        <Compass size={28} strokeWidth={1.5} />
        <span>{alt || 'ASAP Holidays'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      className={`smart-image ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
