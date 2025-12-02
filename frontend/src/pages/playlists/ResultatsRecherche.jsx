import { Link } from "react-router-dom";

import Dropdown from "../../components/Dropdown";
import ModalAjoutVersPlaylist from "./ModalAjoutVersPlaylist";

import "./ResultatsRecherche.css";

export default function ResultatsRecherche({ 
    resultatsRecherche,
    estModalOuvert,
    setEstModalOuvert, 
    playlists, 
    idListe,
    setIdListe,
    musiqueAjout,
    setMusiqueAjout
}) {

    const gererAjoutMusique = (idMusique) => {
        setEstModalOuvert(true);
        setMusiqueAjout(idMusique);
    }

    return <>

        {Object.keys(resultatsRecherche).length === 0 ? 
            <div className="conteneur-resultats">
                <span className="resultats-vide">Aucun résultat n'a été trouvé</span>
            </div>    
    
        :

            <div className="conteneur-resultats">

                <div className="conteneur-haut-resultats">


                    <div className="conteneur-meilleur-resultat">
                        <span className="header-section">Meilleur résultat</span>

                        {resultatsRecherche["chansons"].length === 0 ?
                            <div className="meilleur-resultat"></div>
                        
                        :

                            <div className="meilleur-resultat">
                                <Link to={`/album/${resultatsRecherche["chansons"][0].id_album}`}>
                                    <img className="image-meilleur-resultat" src={resultatsRecherche["chansons"][0].chemin_image} alt={resultatsRecherche["chansons"][0].titre} />
                                </Link>
                                
                                <div className="titre-meilleur-resultat">{resultatsRecherche["chansons"][0].titre}</div>
                                <div>
                                    <span className="type-resultat">Chanson • </span>
                                    <Link className="nom-artiste blanc-artiste" to={`/artiste/${resultatsRecherche["chansons"][0].id_artiste}`}>{resultatsRecherche["chansons"][0].nom_artiste}</Link>
                                </div>
                                
                                
                            </div>
                    
                        }

                        

                    </div>

                    <div className="conteneur-resultats-chansons">

                        <span className="header-section">Chansons</span>


                        <div className="conteneur-ligne-chansons overflow-y-auto">

                            {resultatsRecherche["chansons"].map((chanson, index) => {

                                const optionsChanson = [
                                    { titre: "Ajouter à une playlist", onClick: () => {gererAjoutMusique(chanson.id_musique)}, classeIcone: "bi bi-plus-circle" },
                                ]


                                return (
                                    <div key={index} className="ligne-resultat">
                                        
                                        <img className="image-resultat" src={chanson.chemin_image} alt={chanson.titre} />

                                        <div className="conteneur-titre-artiste">
                                            <div className="nom-chanson">{chanson.titre}</div>
                                                <Link className="nom-artiste" to={`/artiste/${chanson.id_artiste}`}>{chanson.nom_artiste}</Link>
                                        </div>

                                        <span className="duree-chanson">{Math.floor(chanson.duree / 60)}: 
                                            {Math.floor(chanson.duree % 60).toString().padStart(2, "0")}</span>


                                        <Dropdown itemsMenu={optionsChanson} classeIcone={"bi bi-three-dots"}/>
                                    </div>
                                )
                            })}
                        </div>

                    </div>
                </div>

                <div className="conteneur-bas-resultats">

                    <span className="header-section">Artistes</span>

                    <div className="conteneur-resultats-artistes overflow-y-auto">

                        {resultatsRecherche["artistes"].map((artiste, index) => {
                            return (

                                <div key={index} className="artiste">
                                    <img 
                                        className="image-artiste" 
                                        src="/default_profile_picture.jpg" 
                                        alt="image-artiste"
                                    ></img>

                                        <Link className="nom-artiste" to={`/artiste/${artiste.id_artiste}`}>{artiste.nom_artiste}</Link>
                                </div>

                            )
                        })}


                    </div>
                    

                </div>

            </div>
        }


        {estModalOuvert && <ModalAjoutVersPlaylist setEstModalOuvert={setEstModalOuvert} playlists={playlists}
                                            idListe={idListe} setIdListe={setIdListe} musiqueAjout={musiqueAjout}/> }
    </>
}