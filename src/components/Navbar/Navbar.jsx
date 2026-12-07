
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="navbar">

            {/* Website Logo */}
            <div className="logo">
                Explore <span>MP</span>
            </div>

            {/* Hamburger Menu Button */}
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            {/* Navigation Links */}
            <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

                <li>
                    <NavLink to="/" onClick={closeMenu}>Home</NavLink>
                </li>

                <li>
                    <NavLink to="/destinations" onClick={closeMenu}>Destinations</NavLink>
                </li>

                <li>
                    <NavLink to="/heritage" onClick={closeMenu}>Heritage</NavLink>
                </li>

                <li>
                    <NavLink to="/wildlife" onClick={closeMenu}>Wildlife</NavLink>
                </li>

                <li>
                    <NavLink to="/experiences" onClick={closeMenu}>Experiences</NavLink>
                </li>

                <li>
                    <NavLink to="/about" onClick={closeMenu}>About</NavLink>
                </li>

            </ul>

        </nav>
    );
}

export default Navbar;
