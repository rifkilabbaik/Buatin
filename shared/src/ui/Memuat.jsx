export default function Memuat({ label = 'Memuat...' }) {
  return (
    <div className="ui-memuat" role="status" aria-live="polite">
      <span className="ui-memuat__putar" aria-hidden="true" />
      {label ? <span>{label}</span> : null}
    </div>
  );
}
