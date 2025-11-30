import { useState } from "react";
import MenuNavigation from "../../components/MenuNavigation";
import "./CreationAlbum.css";
import imageDefault from "../../assets/ImagePlaylistDefaut.png"

export default function CreerAlbum() {

  const mockListe = [
    {
    titre: "Titre1",
    artiste: "Artiste1",
    duree: "123"
  },
    {
    titre: "Titre1",
    artiste: "Artiste1",
    duree: "115"
  },
    {
    titre: "Titre1",
    artiste: "Artiste1",
    duree: "1009"
  }
];

  const [fichierImage, setfichierImage] = useState(null);
  const [lienImage, setLienImage] = useState(imageDefault);
  const [estChange, setEstChange] = useState(false);
  const [typeAlbum, setTypeAlbum] = useState("select");
  const [listeMusique, setListeMusique] = useState(mockListe);

  function modifierFichierImage() {
    const fichier = event.target.files[0];
    if (fichier) {
      const urlTemp = URL.createObjectURL(fichier);
      setfichierImage(fichier);
      setLienImage(urlTemp);
      setEstChange(true);
    }
  }
  return (
    <div className="creation-album-page flex-column">
      <MenuNavigation />
        <div className="fill-navbar"></div>
        <div className="container-creation-album d-flex flex-column justify-content-center">
          <div className="d-flex flex-column gap-4 align-items-center container-form">
            <div className="d-flex flex-column align-items-center gap-2">
              <h2 className="fs-2 gris">Cr&eacute;er un nouvel album</h2>
            </div>
            <h2 className="fs-4 gris">Information général</h2>
            <div className="d-flex flex-column m-2 justify-content-center container-form-item">
              <label className="gris text-start" htmlFor="identifiant">Titre de l'album</label>
              <input className="form-control rounded" type="text" id="identifiant" />
            </div>
            <div className="d-flex flex-column container-form-item">
              <fieldset className="d-flex">
                <select id="visibilite" className="form-select" defaultValue={"select"} value={typeAlbum} onChange={(e) => setTypeAlbum(e.target.value)}>
                  <option value="select"> S&eacute;lectionner un type d'album</option>
                  <option value="single">Single</option>
                  <option value="microalbum">Microalbum</option>
                  <option value="album">Album</option>
                  <option value="compilation">Compilation</option>
                </select>
              </fieldset>
            </div>
            <h2 className="fs-4 gris">Pochette de l'album</h2>
            <div className="conteneur-bouton-modifier-image container-form-item conteneur-creer-album-pochette ">
              <div className="conteneur-image-playlist">
                <img alt="Image de la liste de lecture" src={lienImage} />
              </div>
                <label htmlFor="inputImage" className="bouton-modifier-creation-album">{estChange ? "Modifier la pochette" : "Ajouter la pochette" }</label>
                <input
                  type="file"
                  id="inputImage"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={modifierFichierImage}
                />
            </div>
            
            <div className="container-form-item">
              <h2 className="fs-4 gris">Contenu de l'album</h2>
              <div className="d-flex">
                <div className="text-align-center bouton-ajouter-chanson d-flex flex-row align-items-center gap-2">
                  <i className="bi bi-plus" style={{fontSize: "2rem", color: "#C0C0C5"}}></i>
                  <div className="gris fw-bolder">Ajouter une chanson</div>
                </div>
              </div>
            </div>
            <div className="container-form-item">
              <ul className="tracks-list list-unstyled .container-form-item">
                {listeMusique.length > 0 ? listeMusique.map(m => 
                <li className="track-item d-flex justify-content-between p-2 rounded mb-2">
                  <div className="d-flex flex-row align-items-center">
                    <span className="track-title">{m.titre}</span>
                    <span className="track-artist gris"> • {m.artiste}</span>
                  </div>
                  <div className="d-flex flex-row align-items-center gap-3">
                  <span className="track-duration"> {Math.floor(m.duree / 60)}:{(m.duree % 60) >= 10 ? m.duree % 60 : "0" + m.duree % 60 }</span>
                    <div className="text-align-center bouton-retirer-chanson d-flex flex-row align-items-center gap-2">
                      <i className="bi bi-plus" style={{fontSize: "1.5rem", color: "#C0C0C5"}}></i>
                      <div className="gris fw-bolder">Retirer la chanson</div>
                    </div>
                  </div>
                </li>
                ) :
                <li className="track-item d-flex justify-content-between p-2 rounded mb-2">
                    <span className="track-title text-center aucun-morceau">Aucun morceau ajouté</span>
                </li>
                }
              </ul>
            </div>
          </div>
        </div>
    </div>
  );
}
