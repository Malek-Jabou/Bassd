import './ModifierProfil.css';
import { useState } from "react";   



export default function ModifierProfil() {
  const [formData, setFormData] = useState({
    nom: "placeholder",
    courriel: "placeholder@example.com",
    mot_de_passe: "",
    bio: "placeholder..",
  });

  function changement(e) {
  }

  function soumission(e) {
  }

  return (
    
    <form className="formulaire" onSubmit={soumission}>
      <h2>Modifier le Profil</h2>

      <label>
        Nom d'utilisateur
        <input
          name="Nom d'utilisateur"
          value={formData.nom}
          onChange={changement}
          type="text"
        />
      </label>

      <label>
        Courriel
        <input
          name="Courriel"
          value={formData.courriel}
          onChange={changement}
          type="courriel"
        />
      </label>

     <label>
        mot de passe
        <input
          name="mot_de_passe"
          value={formData.courriel}
          onChange={changement}
          type="text"
        />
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
        <button>+</button>
      </label>

      <button type="submit">Sauvergarder les chamgements</button>
    </form>

    
  );
}

