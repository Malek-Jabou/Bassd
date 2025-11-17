import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MenuNavigation.css";
import BassClef from "../assets/bass_clef.svg?react";

export default function MenuNavigation() {
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        const onScroll = () => {

            setShowTop(window.scrollY > 200);
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <>
            <nav className="menu-nav">
                <Link to="/" className="brand text-decoration-none">
                    <span>Bass'd</span>
                    <BassClef className="clef" />
                </Link>

                <ul className="menu-items">
                    <li><Link to="/apropos">À propos</Link></li>
                    <li><Link to="/musiques">Musiques</Link></li>
                    <li><Link to="/studios">Studios</Link></li>
                    <li><Link to="/installations">Installations</Link></li>
                    <li><Link to="/communaute">Communauté</Link></li>

                    <li className="login-item">
                        <Link to="/authentification">Se connecter</Link>
                    </li>
                </ul>
            </nav>

            <button
                type="button"
                className={`scroll-top-btn ${showTop ? "is-visible" : ""}`}
                onClick={scrollToTop}
                aria-label="Revenir en haut"
            >
                <span className="arrow-up">▲</span>
            </button>
        </>
    );
}

