import './Profil.css';
import { useQuery } from "@tanstack/react-query";
import { recupererProfilUtilisateur } from '../../api/utilisateur';
import { useNavigate } from 'react-router-dom';
import MenuNavigation from '../../components/MenuNavigation';
import { useEffect } from 'react';
import { deconnecterUtilisateur } from '../../api/utilisateur';

export default function Profil() {

  const navigate = useNavigate();

  const { data, isPending, isSuccess } = useQuery({
    queryKey: ["profil_utilisateur"],
    queryFn: recupererProfilUtilisateur,
    staleTime: Infinity,
    cacheTime: Infinity,
  });

  useEffect(() => {
    if(isSuccess && !data) {
      navigate("/authentification");
    }

  }, [data, isSuccess, navigate]);

  async function gererDeconnexion() {
    try {
        await deconnecterUtilisateur();
        navigate("/");       
    } catch (err) {
        console.error(err);
    }
  }

  return (
    <>
    <MenuNavigation />

    <div className="page-profil">

      {isPending ?

        <div>LOADING...</div>

      : data &&
      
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
            <button onClick={gererDeconnexion}>Déconnexion</button>
          </div>
        </div>
      }   
    </div>
    </>

    
  );
}
