import './Authentification.css';

export default function Authentifier() {

  function traiterAuthentification(e) {
     e.preventDefault();
  }

  return (
    <>
      <form>
        <div className="container formulaire">
          <div className="boite-formulaire">
            <div className="titre-formulaire">
                Se connecter &agrave; son compte 
                <div className="redirection-adhesion">Pas de compte? <a href="/Adhesion">Inscrivez vous</a></div>
            </div>
            <div className="erreur-formulaire"></div>
            <div className="conteneur-elements-formulaire">
            <div className="element-formulaire">
              <label htmlFor="identifiant">Adresse courriel</label>
              <input type="text" id="identifiant" />
            </div>
            <div className="element-formulaire">
              <label htmlFor="motdepasse">Mot de passe</label>
              <input type="password" id="motdepasse" />
            </div>
            <div className="element-formulaire transition-bouton">
              <button onClick={traiterAuthentification}>Se connecter</button>
            </div>
          </div>
          </div>
        </div>
      </form>
    </>
  );
}

