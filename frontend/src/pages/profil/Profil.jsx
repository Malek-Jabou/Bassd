import './Profil.css';


export default function Profil() {
  return (
    <div className="page-profil">
      <div className="container-profil">
        <h1>Profil</h1>

        <div className="section-profil">
          <div className="avatar" />
          <p>Nom d'utilisateur</p>
          <p>Email</p>
        </div>

        <div className="infos-profil">
          <p><strong>Prénom:</strong></p>
          <p><strong>Nom:</strong></p>
          <p><strong>Téléphone:</strong></p>
        </div>

        <div className="boutons-ptofil">
          <button>Modifier</button>
          <button>Déconnexion</button>
        </div>
      </div>
    </div>
  );
}
