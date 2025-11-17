import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MenuNavigation.css";
import Spinner from "./Spinner";
import MiniMenuProfil from "./MiniMenuProfil";
import BassClef from "../assets/bass_clef.svg?react";
import { useQuery } from "@tanstack/react-query";
import { recupererProfilUtilisateur } from "../api/utilisateur";


export default function MenuNavigation() {

    const { data, isPending, error } = useQuery({
        queryKey: ["profil_utilisateur"],
        queryFn: recupererProfilUtilisateur,
        staleTime: Infinity,
        cacheTime: Infinity,
    });
    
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

                </ul>


                {isPending ? 
                    <Spinner /> 
                : !error ? 
                    <MiniMenuProfil profil={data}/>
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

