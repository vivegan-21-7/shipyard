export default function Loading() {
  return (
    <main className="container">
      <div className="status">
        <progress aria-label="Loading ShipYard" className="loading-spinner" />
        <p className="status-text">Loading ShipYard…</p>
      </div>
    </main>
  );
}
