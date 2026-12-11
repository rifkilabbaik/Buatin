import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function Dialog({
  terbuka,
  padaTutup,
  judul,
  lebar = false,
  kaki,
  children,
}) {
  useEffect(() => {
    if (!terbuka) return undefined;
    const saatTombol = (e) => {
      if (e.key === 'Escape') padaTutup?.();
    };
    document.addEventListener('keydown', saatTombol);
    return () => document.removeEventListener('keydown', saatTombol);
  }, [terbuka, padaTutup]);

  if (!terbuka || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="ui-lapisan"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) padaTutup?.();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={judul}
        className={`ui-dialog${lebar ? ' ui-dialog--lebar' : ''}`}
      >
        <div className="ui-dialog__kepala">
          <h2 className="ui-dialog__judul">{judul}</h2>
          <button
            type="button"
            className="ui-tombol ui-tombol--halus ui-tombol--ikon"
            onClick={padaTutup}
            aria-label="Tutup"
          >
            <XMarkIcon width={20} height={20} />
          </button>
        </div>
        <div className="ui-dialog__isi">{children}</div>
        {kaki ? <div className="ui-dialog__kaki">{kaki}</div> : null}
      </div>
    </div>,
    document.body,
  );
}
