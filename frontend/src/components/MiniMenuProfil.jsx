import { Link } from "react-router-dom";
import "./MiniMenuProfil.css";
import { useProfilStore } from "../store/profilStore";

export default function MiniMenuProfil() {

    const { profil } = useProfilStore();

    return (

        <div className="dropdown">
            <img src="../../default_profile_picture.jpg" 
            alt="icone profil utilisateur" 
            className="dropdown-toggle icone-profil" data-bs-toggle="dropdown" aria-expanded="false"
            />

            <ul className="dropdown-menu">
                <li><div className="dropdown-item-text">{profil.nom_utilisateur}</div></li>
                <li><a className="dropdown-item" href="/profil">Profil</a></li>
                <li><a className="dropdown-item" href="/">Paramètres</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" href="/deconnecter">Se déconnecter</a></li>
            </ul>
        </div>
    );
}