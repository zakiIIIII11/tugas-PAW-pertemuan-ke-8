export function ProductSkeletonGrid({ count = 4 }) {
  return (
    <div className="product-grid" aria-label="Memuat produk...">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="card" style={{ paddingBottom: "16px" }}>
          <div
            className="skeleton"
            style={{ height: "210px", borderRadius: 0 }}
          />
          <div
            style={{
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div
              className="skeleton"
              style={{ width: "40%", height: "14px" }}
            />
            <div
              className="skeleton"
              style={{ width: "85%", height: "20px" }}
            />
            <div
              className="skeleton"
              style={{ width: "100%", height: "32px" }}
            />
            <div
              className="skeleton"
              style={{ width: "50%", height: "24px", marginTop: "6px" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function LoadingState({ message = "Memuat data dari server..." }) {
  return (
    <div className="status-box" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="status-box" role="alert">
      <div style={{ fontSize: "2.2rem", marginBottom: "8px" }}>⚠️</div>
      <h3 style={{ color: "var(--danger)", marginBottom: "8px" }}>
        Gagal Memuat Data
      </h3>
      <p style={{ color: "var(--muted)", marginBottom: "18px" }}>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Coba Lagi
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="status-box">
      <div style={{ fontSize: "2.4rem", marginBottom: "8px" }}>📦</div>
      <h3 style={{ marginBottom: "8px" }}>{title}</h3>
      <p style={{ color: "var(--muted)", marginBottom: "18px" }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <button type="button" className="btn btn-outline" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
