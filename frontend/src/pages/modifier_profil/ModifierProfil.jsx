import './ModifierProfil.css';
import { useState } from "react";



export default function ModifierProfil() {
  const [formData, setFormData] = useState({
    nom: "placeholder",
    courriel: "placeholder@example.com",
    mot_de_passe: "okok",
    bio: "placeholder..",
  });

  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);


  function changement(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function soumission(e) {
  }

  return (

    <form className="formulaire" onSubmit={soumission}>
      <h2>Modifier le Profil</h2>

      <label>
        Nom d'utilisateur
        <input
          name="nom"
          value={formData.nom}
          onChange={changement}
        />
      </label>

      <label>
        Courriel
        <input
          name="courriel"
          value={formData.courriel}
          onChange={changement}
          type="courriel"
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

      <label>
        Liens
        <textarea
          name="bio"
          value={formData.bio}
          onChange={changement}
        />
      </label>

      <label>
        Préférences
        <button > + </button>
      </label>

      <button type="submit">Sauvergarder les changements</button>
    </form>


  );
}

