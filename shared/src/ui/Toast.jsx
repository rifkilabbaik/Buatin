import { createContext, useCallback, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';

const KonteksToast = createContext(null);

export function PenyediaToast({ children }) {
  const [daftar, setDaftar] = useState([]);

  const hapusToast = useCallback((id) => {
    setDaftar((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const tampilkanToast = useCallback(
    (pesan, opsi = {}) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const varian = opsi.varian || 'info';
      const durasi = opsi.durasi ?? 3200;
      setDaftar((prev) => [...prev.slice(-3), { id, pesan, varian }]);
      if (durasi > 0) {
        window.setTimeout(() => hapusToast(id), durasi);
      }
    },
    [hapusToast],
  );

  return (
    <KonteksToast.Provider value={tampilkanToast}>
      {children}
      {typeof document !== 'undefined'
        ? createPortal(
            <div className="ui-toast-wadah" aria-live="polite" aria-atomic="true">
              {daftar.map((item) => (
                <div key={item.id} className={`ui-toast ui-toast--${item.varian}`} role="status">
                  <span>{item.pesan}</span>
                  <button
                    type="button"
                    className="ui-tombol ui-tombol--halus ui-tombol--ikon"
                    style={{ width: '1.8rem', minWidth: '1.8rem', minHeight: '1.8rem' }}
                    onClick={() => hapusToast(item.id)}
                    aria-label="Tutup pemberitahuan"
                  >
                    <XMarkIcon width={14} height={14} />
                  </button>
                </div>
              ))}
            </div>,
            document.body,
          )
        : null}
    </KonteksToast.Provider>
  );
}

export function gunakanToast() {
  const fn = useContext(KonteksToast);
  return fn || (() => {});
}
