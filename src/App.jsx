import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { TravelDataProvider } from './context/TravelDataContext';
import { WishlistProvider } from './context/WishlistContext';
import MainLayout from './layouts/MainLayout';
import AboutPage from './pages/AboutPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AuthPage from './pages/AuthPage';
import BlogDetailsPage from './pages/BlogDetailsPage';
import BlogListingPage from './pages/BlogListingPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import BookingPage from './pages/BookingPage';
import ContactPage from './pages/ContactPage';
import CustomerDashboardPage from './pages/CustomerDashboardPage';
import CustomizeTripPage from './pages/CustomizeTripPage';
import DestinationDetailsPage from './pages/DestinationDetailsPage';
import DestinationsPage from './pages/DestinationsPage';
import HomePage from './pages/HomePage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import PackageDetailsPage from './pages/PackageDetailsPage';
import PackageListingPage from './pages/PackageListingPage';
import WishlistPage from './pages/WishlistPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <TravelDataProvider>
          <WishlistProvider>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
              <ScrollToTop />
              <MainLayout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/destinations" element={<DestinationsPage scope="all" />} />
                  <Route
                    path="/international-holidays"
                    element={<DestinationsPage scope="international" />}
                  />
                  <Route
                    path="/domestic-holidays"
                    element={<DestinationsPage scope="domestic" />}
                  />
                  <Route path="/destinations/:slug" element={<DestinationDetailsPage />} />

                  <Route path="/packages" element={<PackageListingPage presetCategory="all" />} />
                  <Route
                    path="/honeymoon-packages"
                    element={
                      <PackageListingPage
                        presetCategory="Honeymoon"
                        presetTitle="Honeymoon Holiday Packages"
                      />
                    }
                  />
                  <Route
                    path="/family-packages"
                    element={
                      <PackageListingPage
                        presetCategory="Family"
                        presetTitle="Family Holiday Packages"
                      />
                    }
                  />
                  <Route
                    path="/luxury-packages"
                    element={
                      <PackageListingPage
                        presetCategory="Luxury"
                        presetTitle="Luxury Holiday Packages"
                      />
                    }
                  />
                  <Route path="/packages/:slug" element={<PackageDetailsPage />} />

                  <Route path="/customize-trip" element={<CustomizeTripPage />} />
                  <Route path="/booking" element={<BookingPage />} />
                  <Route path="/booking/:slug" element={<BookingPage />} />
                  <Route path="/booking-confirmation" element={<BookingConfirmationPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />

                  <Route path="/login" element={<AuthPage />} />
                  <Route path="/register" element={<AuthPage />} />
                  <Route path="/dashboard" element={<CustomerDashboardPage />} />
                  <Route path="/admin" element={<AdminDashboardPage />} />

                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/about-us" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/contact-us" element={<ContactPage />} />
                  <Route path="/blog" element={<BlogListingPage />} />
                  <Route path="/blog/:slug" element={<BlogDetailsPage />} />

                  <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
                  <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />

                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </MainLayout>
            </BrowserRouter>
          </WishlistProvider>
        </TravelDataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
