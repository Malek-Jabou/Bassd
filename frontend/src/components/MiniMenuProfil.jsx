import "./MiniMenuProfil.css";
import { deconnecterUtilisateur } from "../api/utilisateur";
import { useNavigate } from "react-router-dom";

export default function MiniMenuProfil({profil}) {
    const navigate = useNavigate();

    async function gererDeconnexion() {
        try {
            await deconnecterUtilisateur();
            navigate("/");       
        } catch (err) {
            console.error(err);
        }
    }

    return (

        <div className="dropdown">
            <img src="../../default_profile_picture.jpg" 
            alt="icone profil utilisateur" 
            className="dropdown-toggle icone-profil" data-bs-toggle="dropdown" aria-expanded="false"
            />

            <ul className="dropdown-menu menu-profil">
                <li><div className="dropdown-item-text">{profil.nom_utilisateur}</div></li>
                <li><a className="dropdown-item" href="/profil">Profil</a></li>
                <li><a className="dropdown-item" href="/">Paramètres</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><button type="button" className="dropdown-item" onClick={gererDeconnexion}>Se déconnecter</button></li>
            </ul>
        </div>
    );
}