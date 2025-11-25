import "./BoutonBoucler.css";
import BoucleListe from "../../assets/boucle_liste.svg?react";
import BoucleMusique from "../../assets/boucle_musique.svg?react";

export default function BoutonBoucler({typeBouclage, changerModeBouclage}) {

    let ComposantBouclage = typeBouclage === "desactive" || typeBouclage === "liste" ?
        BoucleListe : BoucleMusique;

    return (
        <button id="wrapper-boucler-liste" onClick={changerModeBouclage}>
            <ComposantBouclage className={`boucle
                ${typeBouclage === "liste" ? "boucle-liste" : ""}       
                ${typeBouclage === "musique" ? "boucle-musique" : ""} 
            `}  />
        </button>
    );
}