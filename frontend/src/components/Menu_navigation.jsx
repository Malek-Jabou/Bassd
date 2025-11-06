import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Menu_navigation.css";

export default function Menu_navigation() {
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
                <div className="logo-tab">
                    <span className="brand">
                        <em>Bass'd</em>
                        <img src="/FClef.png" alt="musical note" className="clef" />
                    </span>
                </div>
                <img src="/FClef.png" alt="musical note" className="menu-clef" />

                <ul className="menu-items">
                    <li><Link to="/">ACCUEIL</Link></li>
                    <li><Link to="/apropos">À PROPOS</Link></li>
                    <li><Link to="/services">TEMPLATE 2</Link></li>
                    <li><Link to="/studios">TEMPLATE 3</Link></li>
                    <li><Link to="/installations">TEMPLATE 4</Link></li>
                    <li><Link to="/communaute">COMMUNAUTÉ</Link></li>

                    <li className="search-box">
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            aria-label="Rechercher"
                        />
                    </li>

                    <li className="login-item">
                        <Link to="/authentification">SE CONNECTER</Link>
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

