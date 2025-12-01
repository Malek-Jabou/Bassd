import Dropdown from "../../components/Dropdown";

import "./ResultatsRecherche.css";

export default function ResultatsRecherche({ resultatsRecherche }) {

    const optionsChanson = [
        { titre: "Ajouter à une playlist", onClick: () => {}, classeIcone: "bi bi-plus-circle" },
    ]


    return <>

        {resultatsRecherche.length === 0 ? 
            <div className="conteneur-resultats">
                <span className="resultats-vide">Aucun résultat n'a été trouvé</span>
            </div>    
    
        :

            <div className="conteneur-resultats">

                <div className="conteneur-haut-resultats">
                    
                    <div className="conteneur-meilleur-resultat">
                        <span className="header-section">Meilleur résultat</span>

                        <div className="meilleur-resultat">
                            <img className="image-meilleur-resultat" src={resultatsRecherche[0].chemin_image} alt={resultatsRecherche[0].titre} />
                            <span className="titre-meilleur-resultat">{resultatsRecherche[0].titre}</span>
                            <span className="type-resultat">Chanson</span>

                        </div>

                    </div>

                    <div className="conteneur-resultats-chansons">

                        <span className="header-section">Chansons</span>

                        {resultatsRecherche.map((resultat, index) => {
                            return (
                                <div key={index} className="ligne-resultat">
                                    <img className="image-resultat" src={resultat.chemin_image} alt={resultat.titre} />

                                    <div className="conteneur-titre-artiste">
                                        <span className="nom-chanson">{resultat.titre}</span>
                                        <span className="nom-artiste">{resultat.nom_artiste}</span>
                                    </div>

                                    <span className="duree-chanson">{Math.floor(resultat.duree / 60)}: 
                                        {Math.floor(resultat.duree % 60).toString().padStart(2, "0")}</span>


                                    <Dropdown itemsMenu={optionsChanson} classeIcone={"bi bi-three-dots"}/>
                                </div>
                            )
                        })}

                    </div>
                </div>

                <div className="conteneur-bas-resultats">

                </div>

            </div>
        }
    </>
}