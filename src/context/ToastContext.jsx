import { createContext, useCallback, useContext, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, showToast, dismissToast }}>
      {children}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: '84px',
            right: '24px',
            zIndex: 120,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            maxWidth: '340px',
          }}
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              role="status"
              style={{
                background:
                  toast.type === 'error'
                    ? '#fef2f2'
                    : toast.type === 'success'
                    ? '#f0fdf4'
                    : '#202020',
                color:
                  toast.type === 'error'
                    ? '#b91c1c'
                    : toast.type === 'success'
                    ? '#15803d'
                    : '#ffffff',
                border:
                  toast.type === 'error'
                    ? '1px solid #fecaca'
                    : toast.type === 'success'
                    ? '1px solid #bbf7d0'
                    : '1px solid #202020',
                borderRadius: '10px',
                padding: '12px 16px',
                fontSize: '13px',
                fontWeight: 500,
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <span>{toast.message}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'inherit',
                  cursor: 'pointer',
                  fontSize: '16px',
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
