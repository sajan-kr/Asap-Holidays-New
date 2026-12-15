import './AsapLogo.css';

export default function AsapLogo({ theme = 'light', size = 'md' }) {
  return (
    <span className={`asap-brand asap-brand--${theme} asap-brand--${size}`}>
      <img src={`${import.meta.env.BASE_URL}asap-logo.png`}
        alt="ASAP Holidays"
        className="asap-brand-logo"
      />
    </span>
  );
}
