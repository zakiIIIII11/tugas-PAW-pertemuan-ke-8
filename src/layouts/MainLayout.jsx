import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useStore } from "../context/StoreContext";

export default function MainLayout() {
  const { toast } = useStore();

  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>
      <Footer />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
