import "./BoutonBoucler.css";

export default function BoutonBoucler({typeBouclage, changerModeBouclage}) {

    return (
        <button 
            onClick={changerModeBouclage}
            className={`btn bouton-boucle ${(typeBouclage === "liste") || (typeBouclage === "musique") ? "bouton-boucle-activee" : ""}`}
        >

        {(typeBouclage === "desactive" || typeBouclage === "liste") ? 
            <i className="bi bi-repeat"></i> : <i className="bi bi-repeat-1"></i>}

        </button>
    );
}