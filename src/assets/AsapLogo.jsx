import './AsapLogo.css';

export default function AsapLogo({ theme = 'light', size = 'md' }) {
  return (
    <span className={`asap-brand asap-brand--${theme} asap-brand--${size}`}>
      <svg
        className="asap-brand-mark"
        viewBox="0 0 36 36"
        width="32"
        height="32"
        fill="none"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="9" fill="#FF8900" />
        <path
          d="M10.5 23.5L17.8 9.5L25.5 23.5M13.2 19.2H22.6"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 25.8C13.8 23.2 21.8 22.8 28 24.4"
          stroke="#202020"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="asap-brand-wordmark">
        <strong>ASAP</strong>
        <span>Holidays</span>
      </span>
    </span>
  );
}
