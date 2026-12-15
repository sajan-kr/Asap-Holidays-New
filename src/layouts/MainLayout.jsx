import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import './MainLayout.css';

export default function MainLayout({ children }) {
  return (
    <div className="asap-app-shell">
      <a href="#main-content" className="asap-skip-link">
        Skip to content
      </a>

      <Navbar />
      <main id="main-content" className="asap-main">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
