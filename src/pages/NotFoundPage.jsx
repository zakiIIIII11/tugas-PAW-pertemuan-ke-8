import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="status-box">
      <h1 style={{ fontSize: "3rem", color: "var(--primary)" }}>404</h1>
      <h2 style={{ marginBottom: "8px" }}>Halaman Tidak Ditemukan</h2>
      <p style={{ color: "var(--muted)", marginBottom: "20px" }}>
        Alamat URL yang Anda tuju tidak tersedia.
      </p>
      <Link to="/" className="btn btn-primary">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
