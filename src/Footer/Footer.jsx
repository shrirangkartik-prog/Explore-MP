
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer" id="contact">
            <div className="footer-container">

                {/* About Section */}
                <div className="footer-about">
                <div className="footer-about" id="about"></div>
                    <h2>Explore MP</h2>
                    <p>
                        Discover Madhya Pradesh, the Heart of Incredible India.
                        Explore beautiful destinations, rich heritage,
                        amazing wildlife and unforgettable experiences.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#destinations">Destinations</a></li>
                        <li><a href="#heritage">Heritage</a></li>
                        <li><a href="#wildlife">Wildlife</a></li>
                        <li><a href="#experiences">Experiences</a></li>
                    </ul>
                </div>

                {/* Contact Section */}
                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <p>Phone: 9303032795</p>
                    <p>Email: kartikshrirang25@gmail.com</p>
                    <p>Location: Madhya Pradesh, India</p>
                </div>

                {/* Social Media */}
                <div className="footer-social">
                    <h3>Follow Us</h3>
                    <div className="social-links">
                        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
                        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
                        <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © 2026 Explore MP. All Rights Reserved.
                </p>
                <p>Made with Love❤️ for Madhya Pradesh</p>
            </div>
        </footer>
    );
}

export default Footer;