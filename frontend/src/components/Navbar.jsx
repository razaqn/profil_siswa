import { Link, useLocation } from "react-router-dom";
import { Home, Users, Plus, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(true);

  return (
    <>
      <button className="menu-toggle" onClick={() => setOpen(!open)}>
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
      <aside className={`sidebar ${open ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <span className="logo">📖<span>Profil Siswa</span></span>
        </div>
        <nav className="sidebar-nav">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            <Home size={18} /> Home
          </Link>
          <Link to="/kelas1" className={location.pathname === "/kelas1" ? "active" : ""}>
            <Users size={18} /> Kelas 1
          </Link>
          <Link to="/kelas2" className={location.pathname === "/kelas2" ? "active" : ""}>
            <Users size={18} /> Kelas 2
          </Link>
          <Link to="/kelas3" className={location.pathname === "/kelas3" ? "active" : ""}>
            <Users size={18} /> Kelas 3
          </Link>
          <Link to="/form" className={location.pathname.includes("/form") ? "active" : ""}>
            <Plus size={18} /> Tambah Siswa
          </Link>
        </nav>
      </aside>
    </>
  );
}
