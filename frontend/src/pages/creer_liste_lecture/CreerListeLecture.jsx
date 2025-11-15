import './CreerListeLecture'
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

export default function CreerListeLecture() {

    const [messageErreur, setMessageErreur] = useState("");

    const [donneesListe, setDonneesForm] = useState({
        nom: "",
        description: "",
        publique: false
      });

    function champsVides() {
        const { nom, description } = donneesListe;
        if (nom.trim() === "" || description.trim() === "") {
            return true;
        }
        return false;
    }

    async function creerListe() {
        const reponse = await fetch("http://localhost:8000/liste/creer_liste/",{
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ 
            nom: donneesListe.nom,
            description: donneesListe.description,
            publique: donneesListe.publique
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
            // TODO Naviguer à la page de la liste de lecture
            setTimeout(() => {
              const url = "/liste/"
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

        //Ici les champs sont remplis, on peut procéder à la création
        creerListe();
    }



    return (
        <>
          <form>
            <div className="container-fluid">
              <div className="formulaire-width container p-5 background-form rounded border border-dark d-flex flex-column gap-2">
                <div className="fs-1 gris">
                    Création d'une nouvelle liste de lecture
                </div>
                <div id="conteneur-erreur" className="fs-6 d-flex justify-content-center align-items-center text-danger conteneur-erreur">{messageErreur}</div>
                <div className="d-flex flex-column justify-content-center gap-3">
                  <div className="d-flex flex-column">
                    <label className="gris text-start" htmlFor="nom">Nom</label>
                    <input className="form-control rounded" type="text" id="nom" value={donneesListe.nom} onChange={e => setDonneesForm({ ...donneesListe, nom: e.target.value })}/>
                  </div>
                  <div className="d-flex flex-column">
                    <label className="gris text-start" htmlFor="description">Description</label>
                    <textarea className="form-control" id="description" value={donneesListe.description} onChange={e => setDonneesForm({ ...donneesListe, description: e.target.value})}></textarea>
                  </div>
                  <div className="d-flex flex-column">
                    <fieldset className="d-flex gap-3">
                        <div>Visibilité de la liste de lecture:</div>
                            <select id="visibilite">
                                <option id="prive" onChange={() => setDonneesForm({ ...donneesListe, publique: false })}>Privée</option>
                                <option id="publique" onChange={() => setDonneesForm({ ...donneesListe, publique: true })}>Publique</option>
                            </select>
                    </fieldset>
                  </div>
                  <div className="element-formulaire transition-bouton">
                    <button onClick={validerChangement}  className="bouton-connexion blanc rounded">  Sauvegarder les changements</button>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </>
    );
}