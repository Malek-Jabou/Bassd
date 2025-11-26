import "./Artiste.css";
import { Link } from "react-router-dom";
import MenuNavigation from "../../components/MenuNavigation";
import useArtiste from "../../hooks/useArtiste";

export default function Artiste({ idArtiste }) {
    const { artiste, loading } = useArtiste(idArtiste);

    if (loading) return <div className="loading">Chargement...</div>;
    if (!artiste) return <div className="error">Artiste introuvable</div>;

    const { nom_utilisateur, biographie, pays, albums = [] } = artiste;

    const coverImage =
        albums.length > 0 && albums[0].chemin_image ? albums[0].chemin_image : null;

    return (
        <div className="artist-page">
            <MenuNavigation />

            <div className="container-fluid">
                <div className="artist-container container p-5 background-form rounded border border-dark">
                    {/* HEADER */}
                    <div className="artist-header d-flex flex-column flex-md-row align-items-center gap-4 mb-4">
                        <div className="artist-cover-wrapper">
                            {coverImage ? (
                                <img
                                    src={coverImage}
                                    alt={`Illustration de ${nom_utilisateur}`}
                                    className="artist-cover rounded"
                                />
                            ) : (
                                <div className="artist-cover artist-cover--fallback rounded d-flex align-items-center justify-content-center">
                                    <span>♪</span>
                                </div>
                            )}
                        </div>

                        <div className="artist-infos d-flex flex-column gap-2">
                            <span className="fs-6 violet">Artiste</span>
                            <h1 className="fs-2 gris artist-name">{nom_utilisateur}</h1>
                            {pays && <p className="artist-country violet">{pays}</p>}
                            {biographie && <p className="artist-bio gris">{biographie}</p>}
                        </div>
                    </div>

                    {/* ALBUMS SEULEMENT */}
                    <div className="artist-section">
                        <h2 className="fs-4 violet mb-3">Albums</h2>

                        {albums.length === 0 ? (
                            <p className="gris">Cet artiste n’a pas encore d’album.</p>
                        ) : (
                            <div className="row g-3">
                                {albums.map((album) => (
                                    <div key={album.id_album} className="col-6 col-md-4 col-lg-3">
                                        <Link
                                            to={`/album/${album.id_album}`}
                                            className="artist-album-link"
                                        >
                                            <div className="artist-album-card rounded p-2 h-100">
                                                {album.chemin_image && (
                                                    <img
                                                        src={album.chemin_image}
                                                        alt={album.titre}
                                                        className="artist-album-cover rounded mb-2"
                                                    />
                                                )}
                                                <div className="d-flex flex-column">
                                                    <span className="album-title gris">{album.titre}</span>
                                                    <span className="album-meta violet">
                            {album.type} • {album.date_publication}
                          </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
