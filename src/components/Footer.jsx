import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="footer-logo-row">
                            <span className="navbar-logo">T</span>
                            <span className="navbar-name">TakvenUp</span>
                        </div>
                        <p className="footer-tagline">
                            Where resilient talent meets innovative hiring.
                        </p>
                        <div className="footer-contact">
                            <a href="mailto:hadi@takvenup.com" className="footer-contact-item">
                                <Mail size={16} /> hadi@takvenup.com
                            </a>
                            <span className="footer-contact-item">
                                <MapPin size={16} /> Boston, MA
                            </span>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-col-title">Platform</h4>
                        <Link to="/stories" className="footer-link">Stories</Link>
                        <Link to="/impact" className="footer-link">Impact</Link>
                        <Link to="/employers" className="footer-link">For Employers</Link>
                        <Link to="/contact" className="footer-link">Contact</Link>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-col-title">Company</h4>
                        <Link to="/about" className="footer-link">About</Link>
                        <a href="#" className="footer-link">Careers <ArrowUpRight size={12} /></a>
                        <a href="#" className="footer-link">Blog <ArrowUpRight size={12} /></a>
                        <a href="#" className="footer-link">Press</a>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-col-title">Legal</h4>
                        <a href="#" className="footer-link">Privacy Policy</a>
                        <a href="#" className="footer-link">Terms of Service</a>
                        <a href="#" className="footer-link">Cookie Policy</a>
                    </div>
                </div>

                <div className="divider" />

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} TakvenUp. All rights reserved.
                    </p>
                    <p className="footer-tagline-sm">
                        Built with resilience. Powered by innovation.
                    </p>
                </div>
            </div>
        </footer>
    );
}
