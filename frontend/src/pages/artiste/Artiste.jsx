import "./Artiste.css";
import { useNavigate } from "react-router-dom";
import MenuNavigation from "../../components/MenuNavigation";
import useArtiste from "../../hooks/useArtiste";

import defaultArtistImage from "../../assets/ImageArtisteDefaut.png";
import defaultAlbumCover from "../../assets/ImagePlaylistDefaut.png";

export default function Artiste({ idArtiste }) {
    const { artiste, loading } = useArtiste(idArtiste);
    const navigate = useNavigate(); // 👈 for redirects

    if (loading) return <div className="loading">Chargement...</div>;
    if (!artiste) return <div className="error">Artiste introuvable</div>;

    const { nom_utilisateur, biographie, pays, albums = [] } = artiste;

    // image principale de l'artiste : 1er album ou image par défaut
    const coverImage =
        albums.length > 0 && albums[0].chemin_image?.trim()
            ? albums[0].chemin_image
            : defaultArtistImage;

    const displayCountry =
        pays && pays.trim() !== "" ? pays : "Pays inconnu";

    const displayBio =
        biographie && biographie.trim() !== ""
            ? biographie
            : "Aucune biographie n’est disponible pour cet artiste.";

    const handleOpenAlbum = (album) => {
        // on essaie plusieurs noms possibles, au cas où le backend change
        const albumId =
            album.id_album ??
            album.id ??
            album.idAlbum ??
            album.identifiant;

        if (!albumId) {
            console.warn("Impossible d’ouvrir l’album, id manquant :", album);
            return;
        }

        navigate(`/album/${albumId}`);
    };

    return (
        <div className="artist-page">
            <MenuNavigation />

            <div className="container-fluid">
                <div className="artist-container container p-5 background-form rounded border border-dark">
                    {/* ===== HEADER ARTISTE ===== */}
                    <div className="artist-header d-flex flex-column flex-md-row align-items-center gap-4 mb-4">
                        <div className="artist-cover-wrapper">
                            <img
                                src={coverImage}
                                alt={`Illustration de ${nom_utilisateur}`}
                                className="artist-cover"
                                onError={(e) => {
                                    e.currentTarget.src = defaultArtistImage;
                                }}
                            />
                        </div>

                        <div className="artist-infos d-flex flex-column gap-2">
                            <span className="fs-6 violet">Artiste</span>
                            <h1 className="fs-2 gris artist-name">{nom_utilisateur}</h1>

                            <p className="artist-country violet">{displayCountry}</p>
                            <p className="artist-bio gris">{displayBio}</p>
                        </div>
                    </div>

                    {/* ===== SECTION ALBUMS ===== */}
                    <div className="artist-section">
                        <h2 className="fs-4 violet mb-3">Albums</h2>

                        {albums.length === 0 ? (
                            <p className="gris">Cet artiste n’a pas encore d’album.</p>
                        ) : (
                            <div className="row g-3">
                                {albums.map((album) => {
                                    const albumCover = album.chemin_image?.trim()
                                        ? album.chemin_image
                                        : defaultAlbumCover;

                                    return (
                                        <div
                                            key={
                                                album.id_album ??
                                                album.id ??
                                                album.idAlbum ??
                                                album.identifiant
                                            }
                                            className="col-6 col-md-4 col-lg-3"
                                        >
                                            <div
                                                className="artist-album-card rounded p-2 h-100 artist-album-card--clickable"
                                                onClick={() => handleOpenAlbum(album)}
                                            >
                                                <img
                                                    src={albumCover}
                                                    alt={album.titre}
                                                    className="artist-album-cover rounded mb-2"
                                                    onError={(e) => {
                                                        e.currentTarget.src = defaultAlbumCover;
                                                    }}
                                                />
                                                <div className="d-flex flex-column">
                          <span className="album-title gris">
                            {album.titre}
                          </span>
                                                    <span className="album-meta violet">
                            {album.type} • {album.date_publication}
                          </span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

