import './Adhesion.css'
export default function Adherer() {
 
  function estFormulaireRempli() {
    const MESSAGE_ERREUR_CHAMPS_MANQUANT = "Veuillez remplir tous les champs"
    const inputs = document.getElementByTagName('input');
    for (let i = 0; i < inputs.length(); i++) {
      if (inputs[i].value === null || inputs[i].value === "") {
        // Afficher message d'erreur
        const conteneurErreur = document.getElementById('conteneur-erreur');
        conteneurErreur.innerHTML = MESSAGE_ERREUR_CHAMPS_MANQUANT;
        return false
      }
    }
    return true;
  }

  function estEmailDejaUtilise() {
  
  }

  function estNomUtilisateurDejaUtilise() {

  }

  function validerFormulaire(e) {
    e.preventDefault();
    if (estFormulaireRempli()) {
      if (estEmailDejaUtilise) {

      }
      if (estNomUtilisateurDejaUtilise()) {

      }
    }

  }

  return (
    <>
      <form>
        <div className="container-fluid">
          <div className="container p-5 background-form rounded border border-dark d-flex flex-column gap-2">
            <div className="fs-1 gris">
                Créer un compte
                <div className="fs-6 redirection-adhesion">Vous avez déjà un compte? <a href="/Authentification">Connectez-vous</a></div>
            </div>
            <div id="conteneur-erreur" className="fs-6 d-flex justify-content-center align-items-center text-danger conteneur-erreur"></div>
            <div className="d-flex flex-column justify-content-center gap-3">
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="identifiant">Inscrivez votre adresse courriel</label>
                <input className="form-control rounded" type="text" id="identifiant" />
              </div>
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="nom-utilisateur">Inscrivez le nom d'utilisateur souhait&eacute;</label>
                <input className="form-control rounded" type="text" id="nom-utilisateur" />
              </div>
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="mot-passe">Cr&eacute;er votre mot de passe</label>
                <input className="form-control rounded" type="password" id="mot-passe" />
              </div>
              <div className="d-flex flex-column">
                <label className="gris text-start" htmlFor="mot-passe-confirmation">Confirmer votre mot de passe</label>
                <input className="form-control rounded" type="password" id="mot-passe-confirmation" />
              </div>
              <div className="element-formulaire transition-bouton">
                <button onClick={validerFormulaire} className="bouton-connexion blanc rounded">  Cr&eacute;er votre compte</button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}

