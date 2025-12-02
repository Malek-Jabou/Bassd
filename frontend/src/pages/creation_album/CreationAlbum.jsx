import { use, useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import MenuNavigation from "../../components/MenuNavigation";
import "./CreationAlbum.css";
import imageDefault from "../../assets/ImagePlaylistDefaut.png"

export default function CreerAlbum() {

  const inputFileRef = useRef(null);
  const [idArtiste, setIdArtiste] = useState(0);
  const [artisteCourant, setArtisteCourant] = useState("");
  const [dureeMusique, setDureeMusique] = useState(null);
  const [fichierMusique, setFichierMusique] = useState(null)
  const [fichierImage, setfichierImage] = useState(null);


  const [lienImage, setLienImage] = useState(imageDefault);
  const [estChange, setEstChange] = useState(false);
  const [typeAlbum, setTypeAlbum] = useState("select");
  const [anneeAlbum, setAnneeAlbum] = useState("")
  const [listeMusique, setListeMusique] = useState([]);
  const [titreAlbum, setTitreAlbum] = useState("");
  const [listeArtistes, setListeArtistes] = useState([]);
  const [titreMusique, setTitreMusique] = useState("");
  const [artisteMusique, setArtisteMusique] = useState("");
  const [anneeMusique, setAnneeMusique] = useState("");
  const [paroleMusique, setParoleMusique] = useState("");
  const [cheminFichierMusique, setCheminFichierMusique] = useState(null);

  const [erreurTitreAlbum, setErreurTitreAlbum] = useState("");
  const [erreurAnneeAlbum, setErreurAnneeAlbum] = useState("");

  const [erreurArtisteMusique, setErreurArtisteMusique] = useState("");
  const [erreurTitreMusique, setErreurTitreMusique] = useState("");
  const [erreurAnneeMusique, setErreurAnneeMusique] = useState("");
  const [erreurFichierMusique, setErreurFichierMusique] = useState("");

  const [erreurCreationAlbum, setErreurCreationAlbum] = useState("");
  const [confCreationAlbum, setConfCreationAlbum] = useState("");

  const navigate = useNavigate();

  function modifierFichierImage() {
    const fichier = event.target.files[0];
    if (fichier) {
      const urlTemp = URL.createObjectURL(fichier);
      setfichierImage(fichier);
      setLienImage(urlTemp);
      setEstChange(true);
    }
  }

  function retirerChanson(index) {
    setListeMusique(prev => prev.filter((_, i) => i !== index));
  }

  function ajouterChanson(nouvelleChanson) {
    setListeMusique(prev => [...prev, nouvelleChanson]);
  }

async function obtenirIdArtiste(nomArtiste) {
  try {
    const res = await fetch(`http://localhost:8000/artiste/id/${nomArtiste}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.artiste; 
    } catch (err) {
    console.error("Erreur:", err);
    return undefined; 
  }
}

  async function ajouterMusiqueListe() {
    if (erreurTitreMusique || erreurAnneeMusique || erreurFichierMusique) return;
    if (!titreMusique || !anneeMusique) return;
    
    const chanson = {
        titre: titreMusique,
        artiste: artisteMusique,
        paroles: paroleMusique,
        annee: anneeMusique,
        duree: dureeMusique,
        genres: "",
        fichier: fichierMusique 
    };
    ajouterChanson(chanson);
    setTitreMusique("");
    setArtisteMusique("");
    setAnneeMusique("");
    setParoleMusique("");
    inputFileRef.current.value = "";
  }

  function handleFichierMusique(e) {
    const fichier = e.target.files[0];
    if (fichier) {
        const urlTemp = URL.createObjectURL(fichier);
        setFichierMusique(fichier);
        setCheminFichierMusique(urlTemp);
        setErreurFichierMusique("");
        const audio = new Audio(urlTemp);
        audio.addEventListener("loadedmetadata", () => {
            setDureeMusique(Math.floor(audio.duration)); 
        });
    } else {
        setErreurFichierMusique("Veuillez fournir un fichier audio valide")
    }
  }

  function validerAnnee(valeur) {
    if (!valeur) return "L'année est obligatoire."
    const annee = Number(valeur);
    const anneeActuelle = new Date().getFullYear();
    if (!valeur.trim()) return "L'année est obligatoire.";
    if (isNaN(annee)) return "Veuillez entrer un nombre.";
    if (!Number.isInteger(annee)) return "L'année doit être un entier.";
    if (annee > anneeActuelle) return `L'année ne peut être supérieur à ${anneeActuelle}.`;
    if (annee < 1700) return `L'année ne peut être inférieur à 1700.`;
    return "";
  } 

  function validerChampsPlein(valeur) {
    if (!valeur || !valeur.trim()) return "Le champs est obligatoire."
  }

  function validerArtiste(artiste) {
    const a = artiste.toLowerCase().trim();
    if (listeArtistes.includes(a)) return "";
    return "L'artiste n'est pas connu de notre système";
  }

  async function creerNouvelAlbum() {
    const donneesAlbum = new FormData();
    donneesAlbum.append("pochette", fichierImage);
    donneesAlbum.append("titre", titreAlbum);
    donneesAlbum.append("anneeAlbum", anneeAlbum);
    donneesAlbum.append("typeAlbum", typeAlbum);
    const reponse = await fetch("http://localhost:8000/album/nouveau/", {
      method: "POST",
      credentials: "include",
      body: donneesAlbum,
    });
    if (!reponse.ok) {
        setErreurCreationAlbum("Erreur lors de la création de l'album")
    } else {
        const data = await reponse.json();
        setErreurCreationAlbum("")
        return data.id_album;
    }
  }

  async function ajouterMusiqueAlbum(musique, id) {
    try {  
      const aMusique = await obtenirIdArtiste(encodeURIComponent(musique.artiste));
      const formulaireData = new FormData();
      formulaireData.append("id_artiste", aMusique);
      formulaireData.append("id_album", id);
      formulaireData.append("titre", musique.titre);
      formulaireData.append("date_publication", `${musique.annee}-01-01`);
      formulaireData.append("paroles", musique.paroles);
      formulaireData.append("genres", musique.genres);
      formulaireData.append("fichier", musique.fichier);

      const res = await fetch("http://localhost:8000/ajouter-musique", {
        method: "POST",
        body: formulaireData,
      });
      if (!res.ok) throw new Error("");
    } catch (error) {
      setErreurCreationAlbum("Erreur lors de l'insertion d'une chanson dans l'album")
    }
  }

 async function ajouterAlbum() {
    if (!titreAlbum || !anneeAlbum || !typeAlbum) return;
    const id_album = await creerNouvelAlbum();
    listeMusique.forEach(musique => {
        ajouterMusiqueAlbum(musique, id_album);        
    });
    setConfCreationAlbum("La création de l'album a bien été effectué")
    setTimeout(() => {
      setConfCreationAlbum("");
      setErreurCreationAlbum("");
      navigate(`/album/${id_album}`);
    }, 2000);
  }

  useEffect(() => {
    // Fetch l`ensemble des artistes pour la vérification
    fetch("http://localhost:8000/artiste/obtenir_tous/")
      .then((resultat) => {
        if (!resultat.ok) throw new Error("Erreur lors de la récupération");
        return resultat.json();
      })
      .then((donnees) => setListeArtistes(donnees.artistes))
      .catch((err) => console.error(err));
  }, [])

  useEffect(() => {
    fetch("http://localhost:8000/utilisateur_courant/", {
      credentials: "include" 
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        setArtisteCourant(data.nom_utilisateur);
        setIdArtiste(data.id_utilisateur);
      })
      .catch(err => {
        console.error("Erreur:", err);
      });
  }, [])

  return (
    <div className="creation-album-page flex-column">
      <MenuNavigation />
        <div className="fill-navbar"></div>
        <div className="container-creation-album d-flex flex-column justify-content-center">
          <div className="d-flex flex-column gap-4 align-items-center container-form">
            <div className="d-flex flex-column align-items-center gap-2">
              <h2 className="fs-2 gris">Cr&eacute;er un nouvel album</h2>
            </div>
            <h2 className="fs-4 gris">Information générale</h2>
            {erreurCreationAlbum ? <div className="erreur-creation-album">{erreurCreationAlbum}</div>: ""}
            {confCreationAlbum ? <div className="conf-creation-album">{confCreationAlbum}</div>: ""}
            <div className="d-flex flex-column m-2 justify-content-center container-form-item">
              <label className="gris text-start" htmlFor="identifiant">Titre de l'album</label>
              <input className={`form-control rounded ${(titreAlbum === "") ? "" : erreurTitreAlbum ? "is-invalid" : "is-valid"}`} type="text" id="identifiant" onChange={(e) => {
                    setTitreAlbum(e.target.value);
                    setErreurTitreAlbum(validerChampsPlein(e.target.value));
                }} />
              {erreurTitreAlbum && (
                <div className="invalid-feedback">{erreurTitreAlbum}</div>
              )}
            </div>
            <div className="d-flex flex-column m-2 justify-content-center container-form-item">
              <label className="gris text-start" htmlFor="anneeAlbum">Année publication de l'album</label>
              <input className={`form-control rounded ${(anneeAlbum === "") ? "" : erreurAnneeAlbum ? "is-invalid" : "is-valid"}`} type="text" id="anneeAlbum" onChange={(e) => {
                        setAnneeAlbum(e.target.value);
                        setErreurAnneeAlbum(validerAnnee(e.target.value));
              }}/>
              {erreurAnneeAlbum && (
                <div className="invalid-feedback">{erreurAnneeAlbum}</div>
              )}
            </div>
            <div className="d-flex flex-column container-form-item">
              <fieldset className="d-flex">
                <select id="visibilite" className="form-select" value={typeAlbum} onChange={(e) => setTypeAlbum(e.target.value)}>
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
              <div className="d-flex flex-row justify-content-between">
                <div className="text-align-center bouton-ajouter-chanson d-flex flex-row align-items-center" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
                  <i className="bi bi-plus" style={{fontSize: "2rem", color: "#C0C0C5"}}></i>
                  <div className="gris fw-bolder">Ajouter une chanson</div>
                </div>
                <div className="text-align-center bouton-ajouter-chanson d-flex flex-row align-items-center gap-2" onClick={ajouterAlbum}>
                  <div className="gris fw-bolder">Créer l'album</div>
                  <i className="bi bi-disc" style={{fontSize: "1.5rem", color: "#C0C0C5"}}></i>
                </div>
              </div>
            </div>
            <div className="container-form-item">
              <ul className="tracks-list list-unstyled .container-form-item">
                {listeMusique.length > 0 ? listeMusique.map((m, index) => 
                <li key={index} className="track-item d-flex justify-content-between p-2 rounded mb-2">
                  <div className="d-flex flex-row align-items-center gap-2">
                    <span className="track-title">{m.titre}</span>
                    <span className="track-artist gris">•</span>
                    <span className="track-artist gris">{m.artiste}</span>
                  </div>
                  <div className="d-flex flex-row align-items-center gap-3">
                  <span className="track-duration"> {Math.floor(m.duree / 60)}:{(m.duree % 60) >= 10 ? m.duree % 60 : "0" + m.duree % 60 }</span>
                    <div className="text-align-center bouton-retirer-chanson d-flex flex-row align-items-center gap-2">
                      <i className="bi bi-dash" style={{fontSize: "1.5rem", color: "#C0C0C5"}}></i>
                      <div className="gris fw-bolder" onClick={() => retirerChanson(index)}>Retirer la chanson</div>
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
    <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="staticBackdropLabel">Ajouter un morceau</h5>
          </div>
          <div className="modal-body">
            <div className="d-flex flex-column gap-2">
              <div>
                <label className="gris d-flex text-start" htmlFor="titre-morceau">Titre du morceau</label>
                <input className={`form-control rounded ${(titreMusique === "") ? "" : erreurTitreMusique ? "is-invalid" : "is-valid"}`} type="text" id="titre-morceau" value={titreMusique} onChange={(e) => {
                    setTitreMusique(e.target.value);
                    setErreurTitreMusique(validerChampsPlein(e.target.value));
                }} />
                {erreurTitreMusique && (
                    <div className="invalid-feedback">{erreurTitreMusique}</div>
                )}
              </div>
              <div>
                <label className="gris d-flex text-start" htmlFor="artiste-morceau">Artiste</label>
                <input className={`form-control rounded ${(artisteMusique === "") ? "" : erreurArtisteMusique ? "is-invalid" : "is-valid"}`} type="text" id="artiste-morceau" value={artisteMusique} onChange={(e) => {
                    setArtisteMusique(e.target.value);
                    setErreurArtisteMusique(validerArtiste(e.target.value));
                }} />
                {erreurArtisteMusique && (
                    <div className="invalid-feedback">{erreurArtisteMusique}</div>
                )}
              </div>              
              <div>
                <label className="gris d-flex text-start" htmlFor="annee">Année de publication</label>
                <input className={`form-control rounded ${(anneeMusique === "") ? "" : erreurAnneeMusique ? "is-invalid" : "is-valid"}`} type="text" id="annee" value={anneeMusique} onChange={(e) => {
                        setAnneeMusique(e.target.value);
                        setErreurAnneeMusique(validerAnnee(e.target.value));
                }}/>
                {erreurAnneeMusique && (
                    <div className="invalid-feedback">{erreurAnneeMusique}</div>
                )}
              </div>
              <div>
                <label className="gris d-flex text-start" htmlFor="parole">Paroles</label>
                <textarea className="form-control rounded" id="parole" value={paroleMusique} onChange={(e) => setParoleMusique(e.target.value)}/>
              </div>
              <div>
                <input
                  ref={inputFileRef}
                  type="file"
                  accept="audio/*"
                  onChange={(e) => {
                    handleFichierMusique(e);
                  }}
                  className="form-control rounded"
                />
                <div className="invalid-feedback">{erreurFichierMusique}</div>
              </div>
            </div>
          </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-danger" data-bs-dismiss="modal">Annuler</button>
              <button type="button" className="btn" data-bs-dismiss="modal" onClick={ajouterMusiqueListe} disabled={
                !titreMusique ||            
                !!erreurTitreMusique ||     
                !anneeMusique ||            
                !!erreurAnneeMusique ||     
                !fichierMusique ||          
                !!erreurFichierMusique ||   
                !dureeMusique               
               }>Ajouter la chanson</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
