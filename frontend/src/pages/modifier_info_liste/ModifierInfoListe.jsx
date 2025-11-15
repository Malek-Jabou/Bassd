import './ModifierInfoListe.css'
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

import imageDefaut from '../../assets/ImagePlaylistDefaut.png'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function ModifierProfil() {
  const navigate = useNavigate();

  const { idListe } = useParams();
  const [fichierImage, setfichierImage] = useState(null);
  const [messageErreur, setMessageErreur] = useState("");

  const [donneesListe, setDonneesListe] = useState({
    nom: "",
    description: "",
    publique: false,
    lienImage: imageDefaut
  });

  async function obtenir_info_liste(){
    const reponse = await fetch("http://localhost:8000/liste/obtenir_liste/", {  
        method: "POST",
        credentials: "include" ,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: idListe
        })
    });
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const donnees = await reponse.json();
    setDonneesListe({
        nom: donnees["nom"] || "",
        description: donnees["description"] || "",
        publique: donnees["publique"],
        lienImage: donnees["cheminImage"],
    });
  }


  function champsVides() {
    const { nom, description } = donneesListe;
    if (nom.trim() === "" || description.trim() === "") {
        return true;
    }
    return false;
  }
  
  async function supprimerListe() {
    const reponse = await fetch("http://localhost:8000/liste/supprimer_liste/",{
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        id: idListe,
      }),
    });
    const donnees = await reponse.json();
    if (!donnees.ok) {
        setMessageErreur(donnees.message);
        return;
    } else {
        const conteneurMessage = document.getElementById('conteneur-erreur');
        conteneurMessage.classList.remove('text-danger');
        conteneurMessage.classList.add("text-success");
        setMessageErreur(donnees.message);
        
        // TODO Naviguer à la pages des listes ou home
        setTimeout(() => {
          const url = "/playlists"
          navigate(url);
        }, 2000);
    }
  }

  async function modifierInfoListe() {
    const reponse = await fetch("http://localhost:8000/liste/modifier_liste/",{
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        id: idListe,
      }),
    });
    const donnees = await reponse.json();
    if (!donnees.ok) {
        setMessageErreur(donnees.message);
        return;
    } else {
        const conteneurMessage = document.getElementById('conteneur-erreur');
        conteneurMessage.classList.remove('text-danger');
        conteneurMessage.classList.add("text-success");
        setMessageErreur(donnees.message);
        
        // TODO Naviguer à la pages des listes ou home
        setTimeout(() => {
          const url = "/playlists"
          navigate(url);
        }, 2000);
    }
  }

  async function modifierInfoListe() {
    const donneesImage = new FormData();
    donneesImage.append("image", fichierImage);
    donneesImage.append("id_liste", idListe)
    const reponseImage = await fetch("http://localhost:8000/liste/modifier_image", {
      method: "POST",
      credentials: "include",
      body: donneesImage,
    });
    const resultatImage = await reponseImage.json();
    if (!resultatImage.ok) {
        setMessageErreur(resultatImage.message);
        return;
    } 
    const reponseListe = await fetch("http://localhost:8000/liste/modifier_liste/",{
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        id: idListe,
        nom: donneesListe.nom,
        description: donneesListe.description,
        publique: donneesListe.publique,
      }),
    });
    const donnees = await reponseListe.json();
    if (!donnees.ok) {
        setMessageErreur(donnees.message);
        return;
    } else {
        const conteneurMessage = document.getElementById('conteneur-erreur');
        conteneurMessage.classList.remove('text-danger');
        conteneurMessage.classList.add("text-success");
        setMessageErreur(donnees.message);
        // TODO Naviguer à la page de la liste de lecture
        setTimeout(() => {
          const url = "/liste/" + idListe
          navigate(url);
        }, 2000);
    }
  }

  function validerChangement(e) {
    e.preventDefault();
    if (champsVides()) {
        setMessageErreur("Le nom ou la description ne peuvent pas être vide");
        return;
    }
    setMessageErreur("");
    
    //Ici les champs sont remplis, on peut procéder à la modification
    modifierInfoListe();
  }

  function modifierFichierImage() {
    const fichier = event.target.files[0];
    if (fichier) {
      const urlTemp = URL.createObjectURL(fichier);
      setfichierImage(fichier);
      setDonneesListe({ 
        ...donneesListe, 
        lienImage: urlTemp
      });
    }
  }

  useEffect(() => {
    obtenir_info_liste();
  }, []);  

  return (
    <>
      <form>
        <div className="container-fluid">
          <div className="formulaire-width container p-5 background-form rounded border border-dark d-flex flex-column gap-2">
            <div className="fs-1 gris">
                Modifier les informations de la liste
            </div>
            <div id="conteneur-erreur" className="fs-6 d-flex justify-content-center align-items-center text-danger conteneur-erreur">{messageErreur}</div>
            <div className="d-flex flex-column gap-3">
              <div className="conteneur-image-playlist">
                <img alt="Image de la liste de lecture" src={donneesListe.lienImage} />
              </div>
              <div className="conteneur-bouton-modifier-image">
                <label htmlFor="inputImage" className="bouton-modifier">Modifier l'image</label>
                <input
                  type="file"
                  id="inputImage"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={modifierFichierImage}
                />
              </div>
            </div>

            <div className="d-flex flex-column justify-content-center gap-3">
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="nom">Nom</label>
                <input className="form-control rounded" type="text" id="nom" value={donneesListe.nom} onChange={e => setDonneesListe({ ...donneesListe, nom: e.target.value })}/>
              </div>
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="description">Description</label>
                <textarea className="form-control" id="description" value={donneesListe.description} onChange={e => setDonneesListe({ ...donneesListe, description: e.target.value})}></textarea>
              </div>
              <div className="d-flex flex-column">
                <fieldset className="d-flex gap-3">
                    <div>Visibilité de la liste de lecture:</div>
                    <div className="d-flex gap-2">
                        <input type="radio" id="prive" name="visibilite" value="0" checked={!donneesListe.publique} onChange={() => setDonneesListe({ ...donneesListe, publique: false })} />
                        <label htmlFor="prive">Privée</label>
                    </div>
                    <div className="d-flex gap-2">
                        <input type="radio" id="publique" name="visibilite" value="1" checked={donneesListe.publique} onChange={() => setDonneesListe({ ...donneesListe, publique: true })} />
                        <label htmlFor="publique">Publique</label>
                    </div>
                </fieldset>
              </div>
              <div className="d-flex gap-2 element-formulaire transition-bouton">
                <button onClick={validerChangement} className="bouton-connexion blanc rounded">Sauvegarder les changements</button>
                <button type="button" data-bs-toggle="modal" data-bs-target="#modalSupprimerListe" className="bouton-suppression blanc rounded">Supprimer la liste de lecture</button>
                <div className="modal fade" id="modalSupprimerListe" tabIndex="-1" aria-labelledby="modalSupprimerListeLabel" aria-hidden="true">
                  <div className="modal-dialog">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title" id="modalSupprimerListeLabel">Confirmer la suppression</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                      </div>
                      <div className="modal-body">
                        Voulez-vous vraiment supprimer cette liste de lecture ?<br />
                        Cette action est irr&eacute;versible.

                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
                        <button onClick={supprimerListe} type="button" className="btn btn-danger" data-bs-dismiss="modal">Supprimer la liste</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}