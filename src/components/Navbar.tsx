// src/components/Navbar.tsx

/*
  Navbar Component
  -----------------
  🟢 Requirements:
  ✅ Main navigation links (SPA)
  ✅ Search bar included
  ✅ Active link highlight
  ✅ Sticky navbar always visible on scroll
*/

import { Link, useLocation } from "react-router-dom";
import SearchBar from "./SearchBar";

import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  return (
    <header className="navbar">
      {/* 🟢 Logo / Site Title */}
      <Link to="/" className="navbar-logo">
        Cryptonite
      </Link>

      {/* 🟢 Navigation Links */}
      <nav className="navbar-links">
        <Link className={location.pathname === "/" ? "active" : ""} to="/">
          Home
        </Link>

        <Link
          className={location.pathname === "/live-reports" ? "active" : ""}
          to="/live-reports"
        >
          Live Reports
        </Link>

        {/* ✅ Fix label to match requirement */}
        <Link className={location.pathname === "/ai" ? "active" : ""} to="/ai">
          AI Recommendations
        </Link>

        <Link
          className={location.pathname === "/about" ? "active" : ""}
          to="/about"
        >
          About
        </Link>
      </nav>

      {/* 🟢 Search Input */}
      <div className="navbar-search">
        <SearchBar />
      </div>
    </header>
  );
};

export default Navbar;
