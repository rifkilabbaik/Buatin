import { formatPersen } from '../format.js';

export default function BilahProgres({ nilai = 0, label, tampilkanPersen = true }) {
  const persen = Math.min(100, Math.max(0, Number(nilai) || 0));

  return (
    <div className="ui-progres">
      {label || tampilkanPersen ? (
        <div className="ui-progres__kepala">
          <span>{label || ''}</span>
          {tampilkanPersen ? <span>{formatPersen(persen)}</span> : null}
        </div>
      ) : null}
      <div
        className="ui-progres__rel"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(persen)}
        aria-label={label || 'Progres'}
      >
        <div className="ui-progres__isi" style={{ width: `${persen}%` }} />
      </div>
    </div>
  );
}
