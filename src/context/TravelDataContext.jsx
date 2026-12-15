import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';

const TravelDataContext = createContext(null);

export function TravelDataProvider({ children }) {
  const [destinations, setDestinations] = useState([]);
  const [packages, setPackages] = useState([]);
  const [offers, setOffers] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [whatsappNumber, setWhatsappNumber] = useState('919820012345');
  const [integrations, setIntegrations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshCatalog = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getBootstrap();
      setDestinations(data.destinations || []);
      setPackages(data.packages || []);
      setOffers(data.offers || []);
      setBlogs(data.blogs || []);
      if (data.whatsappNumber) setWhatsappNumber(data.whatsappNumber);
      if (data.integrations) setIntegrations(data.integrations);
    } catch (err) {
      setError(err.message || 'Unable to load ASAP Holidays catalog.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCatalog();
  }, [refreshCatalog]);

  return (
    <TravelDataContext.Provider
      value={{
        destinations,
        packages,
        offers,
        blogs,
        whatsappNumber,
        integrations,
        loading,
        error,
        refreshCatalog,
      }}
    >
      {children}
    </TravelDataContext.Provider>
  );
}

export function useTravelData() {
  const ctx = useContext(TravelDataContext);
  if (!ctx) throw new Error('useTravelData must be used within TravelDataProvider');
  return ctx;
}
