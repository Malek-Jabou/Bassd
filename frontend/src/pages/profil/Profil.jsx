import { useEffect, useState } from "react";
import './Profil.css';

export default function Profil() {
  const [utilisateur, setUtilisateur] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/utilisateur_courant/", {
      credentials: "include", 
    })
      .then(res => res.json())
      .then(data => setUtilisateur(data))
      .catch(err => console.error("Fetch error:", err));
  }, []);

  if (!utilisateur) return <div>Chargement...</div>;

  return (
    <div className="page-profil">
      <div className="container-profil">
        <h1>Profil</h1>

        <div className="section-profil">
          <div className="avatar" />
          <p className="titre">{utilisateur.nom_utilisateur}</p>
          <p className="titre">{utilisateur.courriel}</p>
        </div>

        <div className="infos-profil">
          <p><strong>Bio:</strong> {utilisateur.bio}</p>
          <p><strong>Pays:</strong> {utilisateur.pays}</p>
        </div>

        <div className="bouton">
          <button>
            <a className="lien" href="/modifier_profil">Modifier</a>
          </button>
          <button>Déconnexion</button>
        </div>
      </div>
    </div>
  );
}
