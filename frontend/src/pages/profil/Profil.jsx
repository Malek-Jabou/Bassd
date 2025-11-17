import './Profil.css';
import { useQuery } from "@tanstack/react-query";
import { recupererProfilUtilisateur } from '../../api/utilisateur';
import MenuNavigation from '../../components/MenuNavigation';

export default function Profil() {

  const { data, isPending } = useQuery({
    queryKey: ["profil_utilisateur"],
    queryFn: recupererProfilUtilisateur,
    staleTime: Infinity,
    cacheTime: Infinity,
  });

  return (
    <>
    <MenuNavigation />

    <div className="page-profil">

      {isPending ?

        <div>LOADING...</div>

      :
      
        <div className="container-profil">
          <h1>Profil</h1>

          <div className="section-profil">
            <div className="avatar" />
            <p className="titre">{data.nom_utilisateur}</p>
            <p className="titre">{data.courriel}</p>
          </div>

          <div className="infos-profil">
            <p><strong>Bio:</strong> {data.bio}</p>
            <p><strong>Pays:</strong> {data.pays}</p>
          </div>

          <div className="bouton">
            <button>
              <a className="lien" href="/modifier_profil">Modifier</a>
            </button>
            <button>Déconnexion</button>
          </div>
        </div>
      }   
    </div>
    </>

    
  );
}
