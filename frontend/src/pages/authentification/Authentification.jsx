import './Authentification.css';

export default function Authentifier() {

  function traiterAuthentification(e) {
     e.preventDefault();
  }

  return (
    <>
      <form>
        <div className="container-fluid">
        <div className="container p-5 background-form rounded border border-dark">
          <div className="d-flex flex-column gap-2">
            <div className="fs-1 texte-blanc">Bass'd</div>
            <div className="d-flex justify-content-center flex-column fs-3 texte-blanc">
                Se connecter &agrave; son compte 
                <div className="fs-6">Pas de compte? <a className="texte-blanc" href="/Adhesion">Inscrivez vous</a></div>
            </div>
            <div className="fs-6 d-flex justify-content-center align-items-center text-danger conteneur-erreur"></div>
            <div className="d-flex flex-column justify-content-center gap-3">
              <div className="d-flex flex-column">
                <label className="texte-blanc text-start" htmlFor="identifiant">Adresse courriel</label>
                <input className="form-control rounded" type="text" id="identifiant" />
              </div>
              <div className="d-flex flex-column">
                <label className="texte-blanc text-start" htmlFor="motdepasse">Mot de passe</label>
                <input className="form-control rounded" type="password" id="motdepasse" />
              </div>
              <div>
                <button className="bouton-connexion texte-blanc rounded" onClick={traiterAuthentification}>Se connecter</button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </form>
    </>
  );
}

