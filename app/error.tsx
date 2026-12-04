"use client";

import Link from "next/link";

export default function Error({
  retry,
  reset,
}: {
  error: unknown;
  retry?: () => void;
  reset?: () => void;
}) {
  return (
    <main className="container">
      <div className="status" role="alert">
        <span className="status-icon" aria-hidden="true">
          ⚠️
        </span>
        <h1 className="status-title">Something went wrong</h1>
        <p className="status-sub">
          Something went wrong loading this page. Please try again.
        </p>
        <div className="status-actions">
          <button
            type="button"
            className="status-btn"
            onClick={() => (retry ?? reset)?.()}
          >
            Try again
          </button>
          <Link href="/" className="back-link">
            ← Back to catalog
          </Link>
        </div>
      </div>
    </main>
  );
}
