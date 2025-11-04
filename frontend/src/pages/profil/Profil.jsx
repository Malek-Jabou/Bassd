import './Profil.css';


export default function Profil() {

  const utilisateur = {
    nom_utilisateur: "Blob",
    courriel: "blob@example.com",
    prenom: "Blob",
    nom: "Bilet",
    telephone: "514-xxx-xxxx",
    bio: "De la planete bleh, passionné de musique."
  };

  // const utilisateur = await fetch("/api/utilisateur_courant")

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
          <p><strong>Prénom: </strong> {utilisateur.prenom}</p>
          <p><strong>Nom: </strong> {utilisateur.nom}</p>
          <p><strong>Téléphone: </strong> {utilisateur.telephone}</p>
        </div>

        <p className="titre"><strong>Bio</strong></p>
        <div className="bio">
           <p>{utilisateur.bio}</p>
        </div>

        <div className="bouton">
          <button>  <a className="lien" href="/modifier_profil" >Modifier</a></button>
          <button>Déconnexion</button>
        </div>
      </div>
    </div>
  );
}
