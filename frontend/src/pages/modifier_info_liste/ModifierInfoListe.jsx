import './ModifierInfoListe.css'
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

export default function ModifierProfil() {

  const { idListe } = useParams();
  
  const [messageErreur, setMessageErreur] = useState("");

  const [donneesListe, setDonneesForm] = useState({
    nom: "",
    description: "",
    publique: false
  });

  function obtenir_info_liste(){
    fetch("http://localhost:8000/obtenir_liste/", {  
        method: "POST",
        credentials: "include" ,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: idListe
        })
    })
      .then(reponse => {
        if (!reponse.ok) throw new Error(`HTTP ${res.status}`);
        return reponse.json();
      })
      .then(donnees => {
        setDonneesForm({
          nom: donnees.nom || "",
          description: donnees.description || "",
          publique: donnees.publique,
        });
      })
      .catch(err => {
        console.error("Erreur lors de la récupération des données de la liste:", err);
      });
  }


  function champsVides() {
    const { nom, description } = donneesListe;
    if (nom.trim() === "" || description.trim() === "") {
        return true;
    }
    return false;
  }
  
  async function modifierInfoListe() {
    const reponse = fetch("http://localhost:8000/modifier_liste/",{
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        id: {idListe},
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
          const url = "/liste/" + {idListe}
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
            <div className="d-flex flex-column justify-content-center gap-3">
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="nom">Nom</label>
                <input className="form-control rounded" type="text" id="nom" value={donneesListe.nom} onChange={e => setDonneesForm({ ...donneesListe, nom: e.target.value })}/>
              </div>
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="description">Description</label>
                <textarea class="form-control" id="description" value={donneesListe.description} onChange={e => setDonneesForm({ ...donneesListe, description: e.target.value})}></textarea>
              </div>
              <div className="d-flex flex-column">
                <fieldset className="d-flex gap-3">
                    <div>Visibilité de la liste de lecture:</div>
                    <div className="d-flex gap-2">
                        <input type="radio" id="prive" name="visibilite" value="0" checked={!donneesListe.publique} onChange={() => setDonneesForm({ ...donneesListe, publique: false })} />
                        <label for="prive">Privée</label>
                    </div>
                    <div className="d-flex gap-2">
                        <input type="radio" id="publique" name="visibilite" value="1" hecked={donneesListe.publique} onChange={() => setDonneesForm({ ...donneesListe, publique: true })} />
                        <label for="publique">Publique</label>
                    </div>
                </fieldset>
              </div>
              <div className="element-formulaire transition-bouton">
                <button onClick={validerChangement} className="bouton-connexion blanc rounded">  Sauvegarder les changements</button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}