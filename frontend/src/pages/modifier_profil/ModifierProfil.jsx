import './ModifierProfil.css';
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function ModifierProfil() {
  const navigate = useNavigate();
  const [toast, setToast] = useState("");

  const [donneesForm, setdonneesForm] = useState({
    nom: "placeholder",
    courriel: "placeholder@example.com",
    mot_de_passe: "",
    bio: "placeholder..",
  });

  const [erreurs, setErreurs] = useState({
    courriel: "",
    general: ""

  });

  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);

  // vérification lors de changements dans le formulaire
  function changement(e) {
    const { name, value } = e.target;

    setdonneesForm(prev => ({ ...prev, [name]: value }));

    if (name === "courriel") {
      const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      setErreurs(prev => ({
        ...prev,
        courriel: regexEmail.test(value) ? "" : "Format de courriel invalide"
      }));
    }
  }


  // on revérifie avant d'envoyer les données que tout les champs sont appropriés 
  function validerForm(data) {
    const errors = {};
    let aErreur = false;

    if (!data.nom.trim() || !data.courriel.trim() || !data.mot_de_passe.trim()) {
      errors.general = "Veuillez remplir tous les champs obligatoires.";
      aErreur = true;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (data.courriel && !regexEmail.test(data.courriel)) {
      errors.courriel = "Format d'email invalide.";
      aErreur = true;
    }

    return { aErreur, errors };
  }

  // envoie les données vers le backend
  async function envoyerDonnee(donneesForm) {
    try {
      //  TOD OCHANGE 1 PAR CURRENT SESH
      const resultat = await fetch(`http://localhost:8000/modification_profil/1`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(donneesForm)
      });

      const data = await resultat.json();

      if (resultat.ok) {
        return { ok: true, message: data[0] || "Succès des modifications." };
      } else {
        return { ok: false, message: data[0] || "Erreur lors de la modification." };
      }

    } catch (err) {
      console.error("Serveur kaput:", err);
      return { ok: false, message: err.message };
    }
  }

  // methode parent des vérifications et de l'envoie. S'assure de pas reload la 
  // page si un problème survient
  async function soumission(e) {
    e.preventDefault();

    const { aErreur, errors } = validerForm(donneesForm);
    setErreurs(errors);

    if (aErreur) return;

    const resultat = await envoyerDonnee(donneesForm);

    console.log("Réponse API:", resultat);
    console.log("Données envoyées:", donneesForm);

    if (resultat.ok) {

      setToast("Modifications complétées avec succès!");

      setTimeout(() => setToast(""), 2000);

      setTimeout(() => navigate("/Profil"), 1000);
    }

  }



  /* DÉBUT DE LA PAGE HTML */



  return (
    <div>
      <form className="formulaire" onSubmit={soumission}>


        <h2>Modifier le Profil</h2>

        <p className="erreur-texte">
          {erreurs.courriel || ""}
        </p>
        <p className="erreur-texte">
          {erreurs.general || ""}
        </p>


        <label>
          Nom d'utilisateur
          <input
            name="nom"
            value={donneesForm.nom}
            onChange={changement}
            type="text"
          />
        </label>

        <label>
          Courriel
          <input
            name="courriel"
            value={donneesForm.courriel}
            onChange={changement}
            type="email"
            className={erreurs.courriel ? "input-erreur" : ""}
          />

        </label>

        <label>
          Mot de passe
          <div className="ligne-mot-de-passe">
            <input
              name="mot_de_passe"
              value={donneesForm.mot_de_passe}
              onChange={changement}
              type={afficherMotDePasse ? "text" : "password"}
            />
            <button
              type="button"
              onClick={() => setAfficherMotDePasse(!afficherMotDePasse)}
              className="btn-show-password"
            >
              {afficherMotDePasse ? "Masquer" : "Afficher"}
            </button>
          </div>
        </label>

        <label>
          Bio
          <textarea
            name="bio"
            value={donneesForm.bio}
            onChange={changement}
          />
        </label>

        <button type="submit">Sauvegarder les changements</button>
      </form>

      {toast && <div style={{ fontSize: "0.9rem", color: "white", marginTop: "10px" }}>{toast}</div>}

    </div>

  );
}
