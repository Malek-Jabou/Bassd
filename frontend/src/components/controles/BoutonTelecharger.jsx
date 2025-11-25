import "./BoutonTelecharger.css";
import { telechargerMusique } from "../../api/musique";
import Telechargement from "../../assets/telechargement.svg?react";

export default function BoutonTelecharger({id_musique}) {

    return (
        <button className="wrapper-bouton-telecharger" onClick={() => telechargerMusique(id_musique)}>
            <Telechargement className="bouton-telecharger"/>
        </button>
    );
}