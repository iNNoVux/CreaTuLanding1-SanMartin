import { NavLink, Link } from "react-router-dom";
import CartWidget from "./CartWidget";

const NavBar = () => {
  const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    color: isActive ? "#111" : "#444",
    fontWeight: isActive ? 700 : 400,
  });

  return (
    <header style={{ borderBottom: "1px solid #e5e5e5", padding: "12px 18px" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#111" }}>
          <h1 style={{ margin: 0, fontSize: "18px" }}>Mi Tienda</h1>
        </Link>

        <ul style={{ listStyle: "none", display: "flex", gap: "14px", margin: 0, padding: 0 }}>
          <li><NavLink to="/" style={linkStyle}>Inicio</NavLink></li>
          <li><NavLink to="/category/cafe" style={linkStyle}>Café</NavLink></li>
          <li><NavLink to="/category/accesorios" style={linkStyle}>Accesorios</NavLink></li>
        </ul>

        <CartWidget />
      </nav>
    </header>
  );
};

export default NavBar;
