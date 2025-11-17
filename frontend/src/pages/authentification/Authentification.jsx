import './Authentification.css';
import { useNavigate } from "react-router-dom";
import MenuNavigation from '../../components/MenuNavigation';
import Footer from '../../components/Footer';

export default function Authentifier() {


  const navigate = useNavigate();

  function sontChampsValides(courriel, motDePasse) {

    // Vérifie si les éléments existent
    if (!courriel || !motDePasse) {
      return false;
    }

    const courrielTrim = courriel.value.trim();
    const motDePasseTrim = motDePasse.value.trim();

    // Vérifie si les champs sont vides
    if (!courrielTrim || !motDePasseTrim) {
      return false;
    }
    return true;
  }


  function traiterAuthentification(e) {
    e.preventDefault();
    const courriel = document.getElementById('identifiant'); 
    const motDePasse = document.getElementById('motdepasse');
    // Valider Champs
    if (sontChampsValides(courriel, motDePasse)) {
      fetch("http://localhost:8000/authentifier/", {
        method: "POST",

        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          identifiant: courriel.value.trim(),
          motdepasse: motDePasse.value.trim()                                     
        }),
      })
      .then(resultat => resultat.json())
      .then(donnees => {
        const message = document.getElementById('conteneur-erreur');
        message.innerHTML = donnees["message"];
        if (donnees["ok"]) {
        setTimeout(() => {
          navigate("/playlists");
        }, 1000);
      }
      })
      .catch(console.error);  
    }

  }

  return (
    <>
      <MenuNavigation />

      <form className="formulaire-authentification">
        <div className="container-fluid">
        <div className="formulaire-auth-width container p-5 background-form rounded border border-dark">
          <div className="d-flex flex-column gap-2">
            <div className="fs-1 gris">Se connecter</div>
            <div className="d-flex justify-content-center flex-column fs-3 gris"> 
                <div className="fs-6">Pas de compte? <a className="gris" href="/Adhesion">Inscrivez vous</a></div>
            </div>
            <div id="conteneur-erreur" className="fs-6 d-flex justify-content-center align-items-center text-danger conteneur-erreur"></div>
            <div className="d-flex flex-column justify-content-center gap-3">
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="identifiant">Adresse courriel</label>
                <input className="form-control rounded" type="text" id="identifiant" />
              </div>
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="motdepasse">Mot de passe</label>
                <input className="form-control rounded" type="password" id="motdepasse" />
              </div>
              <div>
                <button className="bouton-connexion blanc rounded" onClick={traiterAuthentification}>Se connecter</button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </form>

    </>
  );
}

