import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MenuNavigation.css";
import Spinner from "./Spinner";
import MiniMenuProfil from "./MiniMenuProfil";
import BassClef from "../assets/bass_clef.svg?react";
import { useProfilStore } from "../store/profilStore";

export default function MenuNavigation() {

    const {estConnecte, profil, obtenirProfil} = useProfilStore();
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        if(estConnecte === null || (estConnecte && !profil.nom_utilisateur)) {
            obtenirProfil();
        }

    }, [estConnecte, profil]);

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

                </ul>


                {estConnecte === null ? 
                    <Spinner /> 
                : estConnecte ? 
                    <MiniMenuProfil />
                : 
                    <div className="login-item">
                        <Link to="/authentification">Se connecter</Link>
                    </div>
                }
                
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

