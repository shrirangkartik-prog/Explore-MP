
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            {/* Website Logo */}
            <div className="logo">
                Explore <span>MP</span>
            </div>

            {/* Navigation Links */}
            <ul className="nav-links">
                <li>
                    <NavLink to="/">Home</NavLink>
                </li>

                <li>
                    <NavLink to="/destinations">Destinations</NavLink>
                </li>

                <li>
                    <NavLink to="/heritage">Heritage</NavLink>
                </li>

                <li>
                    <NavLink to="/wildlife">Wildlife</NavLink>
                </li>

                <li>
                    <NavLink to="/experiences">Experiences</NavLink>
                </li>

                <li>
                    <NavLink to="/about">About</NavLink>
                </li>
            </ul>

        </nav>
    );
}

export default Navbar;
