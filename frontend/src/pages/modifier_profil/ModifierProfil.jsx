import './ModifierProfil.css';
import { useState } from "react";

export default function ModifierProfil() {

  const [formData, setFormData] = useState({
    nom: "placeholder",
    courriel: "placeholder@example.com",
    mot_de_passe: "",
    bio: "placeholder..",
  });

  const [erreurs, setErreurs] = useState({
    courriel: ""
  });

  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);
  function changement(e) {
    const { name, value } = e.target;

    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === "courriel") {
      const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      setErreurs(prev => ({
        ...prev,
        courriel: regexEmail.test(value) ? "" : "Format de courriel invalide"
      }));
    }
  }

  function soumission(e) {
    e.preventDefault();
    console.log("Données envoyées:", formData);
  }

  return (
    <form className="formulaire" onSubmit={soumission}>



      <h2>Modifier le Profil</h2>

      <p className="erreur-texte">
        {erreurs.courriel || ""}
      </p>


      <label>
        Nom d'utilisateur
        <input
          name="nom"
          value={formData.nom}
          onChange={changement}
          type="text"
        />
      </label>

      <label>
        Courriel
        <input
          name="courriel"
          value={formData.courriel}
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
            value={formData.mot_de_passe}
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
          value={formData.bio}
          onChange={changement}
        />
      </label>

      <button type="submit">Sauvegarder les changements</button>
    </form>
  );
}
