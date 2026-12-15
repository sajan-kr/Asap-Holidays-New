import { useEffect, useState } from 'react';
import { Compass } from 'lucide-react';
import { DEFAULT_FALLBACK_IMAGE, resolveAssetUrl } from '../assets/imageRegistry';
import './SmartImage.css';

export default function SmartImage({
  src,
  alt,
  className = '',
  aspectRatio = '4/3',
  priority = false,
}) {
  const resolved = resolveAssetUrl(src);
  const [imgSrc, setImgSrc] = useState(resolved);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setImgSrc(resolved);
    setFailed(false);
    setLoaded(false);
  }, [resolved]);

  const handleError = () => {
    if (imgSrc !== DEFAULT_FALLBACK_IMAGE) {
      setImgSrc(DEFAULT_FALLBACK_IMAGE);
      return;
    }
    setFailed(true);
  };

  if (failed) {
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
      src={imgSrc}
      alt={alt || 'ASAP Holidays travel destination'}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      className={`smart-image ${loaded ? 'is-loaded' : 'is-loading'} ${className}`}
      onLoad={() => setLoaded(true)}
      onError={handleError}
    />
  );
}
