import './Profil.css';
import { useQuery } from "@tanstack/react-query";
import { recupererProfilUtilisateur, deconnecterUtilisateur } from '../../api/utilisateur';
import { useNavigate, Link } from 'react-router-dom';
import MenuNavigation from '../../components/MenuNavigation';
import { useEffect } from 'react';
import defaultArtistImage from "../../assets/ImageArtisteDefaut.png";

export default function Profil() {
    const navigate = useNavigate();

    const { data, isPending, isSuccess } = useQuery({
        queryKey: ["profil_utilisateur"],
        queryFn: recupererProfilUtilisateur,
        staleTime: Infinity,
        cacheTime: Infinity,
    });

    useEffect(() => {
        if (isSuccess && !data) {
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
                {isPending ? (
                    <div>LOADING...</div>
                ) : (
                    data && (
                        <div className="container-profil">
                            <h1>Profil</h1>

                            <div className="profil-header">
                                <img
                                    className="avatar"
                                    src={data.chemin_image || defaultArtistImage}
                                    alt={`Avatar de ${data.nom_utilisateur}`}
                                    onError={(e) => { e.currentTarget.src = defaultArtistImage; }}
                                />

                                <div className="profil-columns">
                                    <div className="profil-col-left">
                                        <p><strong>Nom :</strong> {data.nom_utilisateur}</p>
                                        <p><strong>Email :</strong> {data.courriel}</p>
                                    </div>

                                    <div className="profil-col-right">
                                        <p><strong>Pays :</strong> {data.pays || "—"}</p>
                                        <p><strong>Rôle :</strong> {data.role}</p>
                                    </div>
                                </div>
                            </div>

                            <h2 className="bio-h2">Biographie</h2>
                            <div className="profil-bio">

                                <p>
                                    {data.bio && data.bio.trim() !== ""
                                        ? data.bio
                                        : "Aucune biographie n’a encore été ajoutée."}
                                </p>
                            </div>

                            <div className="profil-actions">
                                <Link
                                    to="/modifier_profil"
                                    className="btn-profil btn-profil-secondary"
                                >
                                    Modifier
                                </Link>
                                <button
                                    onClick={gererDeconnexion}
                                    className="btn-profil btn-profil-primary"
                                >
                                    Déconnexion
                                </button>
                            </div>
                        </div>
                    )
                )}
            </div>
        </>
    );
}
