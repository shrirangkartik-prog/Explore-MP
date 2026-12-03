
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
                <li><a href="#home">Home</a></li>
                <li><a href="#destinations">Destinations</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>

        </nav>
    );
}

export default Navbar;
