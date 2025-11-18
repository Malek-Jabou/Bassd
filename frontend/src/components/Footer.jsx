import './Footer.css';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3 className="footer-logo">Bass'd</h3>
                    <p className="footer-tagline">Ta musique, tes moods, partout.</p>
                </div>

                <div className="footer-section">
                    <h4>Produit</h4>
                    <ul>
                        <li><a href="#features">Fonctionnalités</a></li>
                        <li><a href="#pricing">Tarifs</a></li>
                        <li><a href="#download">Télécharger</a></li>
                        <li><a href="#premium">Premium</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Entreprise</h4>
                    <ul>
                        <li><a href="#about">À propos</a></li>
                        <li><a href="#jobs">Emplois</a></li>
                        <li><a href="#press">Presse</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Légal</h4>
                    <ul>
                        <li><a href="#privacy">Confidentialité</a></li>
                        <li><a href="#terms">Conditions</a></li>
                        <li><a href="#cookies">Cookies</a></li>
                        <li><a href="#accessibility">Accessibilité</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Communauté</h4>
                    <ul>
                        <li><a href="#support">Support</a></li>
                        <li><a href="#artists">Artistes</a></li>
                        <li><a href="#developers">Développeurs</a></li>
                        <li><a href="#blog">Blog</a></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-socials">
                    <a href="#instagram" aria-label="Instagram">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                        </svg>
                    </a>
                    <a href="#twitter" aria-label="Twitter">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                        </svg>
                    </a>
                    <a href="#facebook" aria-label="Facebook">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                        </svg>
                    </a>
                    <a href="#youtube" aria-label="YouTube">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                        </svg>
                    </a>
                </div>

                <p className="footer-copyright">
                    © 2025 Bass'd. Tous droits réservés. — Montréal, QC
                </p>
            </div>
        </footer>
    );
}