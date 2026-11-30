export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          &copy; {new Date().getFullYear()} NusaStore — Dibangun dengan React,
          React Router, Context API &amp; DummyJSON API.
        </p>
      </div>
    </footer>
  );
}
