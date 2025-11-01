import './Profil.css';


export default function Profil() {
  return (
    <div className = "page-profil">
      <div className = "container-profil">
        <h1>Profil</h1>

        <div className = "section-profil">
          <div className = "avatar" />
          <p className = "titre">Nom d'utilisateur</p>
          <p className = "titre">Email</p>
        </div>

        <div className = "infos-profil">
          <p><strong>Prénom:</strong></p>
          <p><strong>Nom:</strong></p>
          <p><strong>Téléphone:</strong></p>
        </div>

        <p className="titre">Bio</p>
        <div className = "bio">
          <p> </p>
        </div>

        <div className="bouton">
          <button>  <a className="lien" href="/modifier_profil" >Modifier</a></button>
          <button>Déconnexion</button>
        </div>
      </div>
    </div>
  );
}
