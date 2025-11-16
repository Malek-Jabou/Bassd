import { useState } from "react";
import Menu_navigation from "../../components/Menu_navigation";
import Barre_progression from "../../components/controles/Barre_progression";
import "./Playlists.css";
import { UNSAFE_shouldHydrateRouteLoader } from "react-router-dom";

// --- MOCK OBJECT ---
const MOCK_UTILISATEUR = {
    id_utilisateur: 1,
    nom_utilisateur: "EvaB",
};

const MOCK_PLAYLISTS = [
    {
        id_liste_lecture: 1,
        id_utilisateur: 1,
        nom_liste: "Funky Mornings",
        description_liste: "Pour se réveiller avec des basslines qui groovent.",
        nom_createur: "EvaB",
        est_publique: true,
        chemin_image: "/images/playlists/funky.png",
        musiques: [
            {
                id_musique: 11,
                titre: "Bassline Sunrise",
                artiste: "Groove Unit",
                album: "Morning Vibes",
                duree_texte: "3:34",
            },
            {
                id_musique: 12,
                titre: "Coffee & Slap",
                artiste: "Slap Nation",
                album: "Low End Stories",
                duree_texte: "3:07",
            },
            {
                id_musique: 13,
                titre: "Metro Groove",
                artiste: "City Pulse",
                album: "Urban Bass Tapes",
                duree_texte: "4:01",
            },
        ],
    },
    {
        id_liste_lecture: 2,
        id_utilisateur: 1,
        nom_liste: "Playlist 1 – Study / Chill",
        description_liste: "Ambiance calme pour coder sans trop de paroles.",
        nom_createur: "EvaB",
        est_publique: false,
        chemin_image: "/images/playlists/chill.png",
        musiques: [
            {
                id_musique: 21,
                titre: "Lo-Fi Bass Pad",
                artiste: "Soft Circuits",
                album: "Night Sessions",
                duree_texte: "3:23",
            },
            {
                id_musique: 22,
                titre: "Quiet Strings",
                artiste: "Midnight Trio",
                album: "Study Rooms",
                duree_texte: "4:25",
            },
        ],
    },
];

export default function Playlist() {
    const [playlists] = useState(MOCK_PLAYLISTS);
    const [selectedPlaylistId, setSelectedPlaylistId] = useState(
        MOCK_PLAYLISTS[0]?.id_liste_lecture ?? null
    );
    const [selectedTrackId, setSelectedTrackId] = useState(
        MOCK_PLAYLISTS[0]?.musiques[0]?.id_musique ?? null
    );
    const [isShuffled, setIsShuffled] = useState(false);
    const [sortBy, setSortBy] = useState("custom"); // personnalisé, titre, artiste, album
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(70);

    const selectedPlaylist = playlists.find(
        (p) => p.id_liste_lecture === selectedPlaylistId
    );

    const [idListe, setIdListe] = useState([]);
    const [modalOuvert, setModalOuvert] = useState(false);
    const [musiqueAjout, setMusiqueAjout] = useState(null);
    const [ sortOrder, setSortOrder ] = useState("asc"); // asc | desc



    function handleSelectPlaylist(id) {
        setSelectedPlaylistId(id);
        const playlist = playlists.find((p) => p.id_liste_lecture === id);
        if (playlist && playlist.musiques.length > 0) {
            setSelectedTrackId(playlist.musiques[0].id_musique);
        } else {
            setSelectedTrackId(null);
        }
    }

    function handleShuffle() {
        setIsShuffled((prev) => !prev);
    }

    function handleSort(type) {
        if (sortBy === type) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
        } else {
            setSortBy(type);
            setSortOrder("asc");
        }
        setSortBy(type);
    }

    function handlePlayPlaylist() {
        if (!selectedPlaylist || selectedPlaylist.musiques.length === 0) return;

        // Si aucune piste n'est encore sélectionnée, démarrer sur la première
        if (!currentTrack) {
            setSelectedTrackId(selectedPlaylist.musiques[0].id_musique);
            setIsPlaying(true);
            return;
        }

        // Sinon : basculer lecture / pause
        setIsPlaying((prev) => !prev);
    }

    function handlePlayTrack(trackId) {
        setSelectedTrackId(trackId);
        setIsPlaying(true);
    }

    function handleTogglePlay() {
        // Bouton central du lecteur (en bas)
        setIsPlaying((prev) => !prev);
    }

    function handleVolumeChange(e) {
        const newVolume = Number(e.target.value);
        setVolume(newVolume);
        // plus tard : appliquer newVolume à ton <audio> ou contexte global
    }

    // Trier les pistes selon le critère sélectionné
    function getSortedTracks(tracks) {
        if (!tracks) return [];

        let sorted = [...tracks];

        if (isShuffled) {
            return sorted.sort(() => Math.random() - 0.5);
        }

        const factor = sortOrder === "asc" ? 1 : -1;

        switch (sortBy) {
            case "title":
                sorted.sort((a, b) => factor * a.titre.localeCompare(b.titre));
                break;
            case "artist":
                sorted.sort((a, b) => factor * a.artiste.localeCompare(b.artiste));
                break;
            case "album":
                sorted.sort((a, b) => factor * a.album.localeCompare(b.album));
                break;
            case "custom":
            default:
                break;
        }

        return sorted;
    }


    const retraitMusique = async (trackId) => {
        if (!selectedPlaylist) return;
        // on essaie de supprimer la musique
        try {
            const res = await fetch(
                `http://127.0.0.1:8000/supprimer_musique_liste/${selectedPlaylist.id_liste_lecture}/musique/${trackId}`,
                {
                    method: "DELETE"
                }
            );

            // update l'affichage si succes
            if (res.ok) {
                setDisplayedTracks(prev => prev.filter(t => t.id_musique !== trackId));
            }
        } catch (e) {
            console.error("Oopsy:", e);
        }
    };
    const ajourMusiqueListe = async () => {
        if (!musiqueAjout) return;

        try {
            for (const playlistId of idListe) {
                await fetch(
                    `http://127.0.0.1:8000/ajouter_musique_liste/${playlistId}/musique/${musiqueAjout}`,
                    {
                        method: "POST"
                    }
                );
            }
            setModalOuvert(false);
            setIdListe([]);
            setMusiqueAjout(null);

        } catch (error) {
            console.error("Oopsy:", error);
        }
    };

    const deroulerPlaylists = (id) => {
        setIdListe((prev) =>
            prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
        );
    };


    const currentTrack =
        selectedPlaylist?.musiques.find((m) => m.id_musique === selectedTrackId) ??
        null;

    const displayedTracks = selectedPlaylist
        ? getSortedTracks(selectedPlaylist.musiques)
        : [];

    return (
        <div className="playlist-shell">
            <div className="playlist-page">
                <Menu_navigation />

                <div className="playlist-layout">
                    {/* --------- BARRE LATÉRALE : VOS PLAYLISTS --------- */}
                    <aside className="playlist-sidebar">
                        <h2 className="playlist-sidebar-title">Vos playlists</h2>
                        <ul className="playlist-list">
                            {playlists.map((pl) => (
                                <li
                                    key={pl.id_liste_lecture}
                                    className={
                                        "playlist-item" +
                                        (pl.id_liste_lecture === selectedPlaylistId
                                            ? " playlist-item--active"
                                            : "")
                                    }
                                    onClick={() => handleSelectPlaylist(pl.id_liste_lecture)}
                                >
                                    <div className="playlist-item-icon">
                                        {pl.chemin_image ? (
                                            <img
                                                src={pl.chemin_image}
                                                alt={`Playlist ${pl.nom_liste}`}
                                                className="playlist-item-thumb"
                                            />
                                        ) : (
                                            <span className="playlist-disc" />
                                        )}
                                    </div>

                                    <div className="playlist-item-text">
                                        <span className="playlist-item-name">
                                            <span className="playlist-item-name-main">
                                                {pl.nom_liste} • {pl.musiques.length} piste
                                                {pl.musiques.length > 1 ? "s" : ""}
                                            </span>
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="playlist-user">
                            <div className="playlist-user-left">
                                <div className="playlist-user-avatar">
                                    {MOCK_UTILISATEUR.nom_utilisateur
                                        .charAt(0)
                                        .toUpperCase()}
                                </div>
                                <div className="playlist-user-info">
                                    <span className="playlist-user-name">
                                        {MOCK_UTILISATEUR.nom_utilisateur}
                                    </span>
                                    <span className="playlist-user-role">Profil Bass'd</span>
                                </div>
                            </div>
                            <button
                                type="button"
                                className="playlist-user-settings"
                                aria-label="Paramètres"
                            >
                                <i className="bi bi-gear"></i>
                            </button>
                        </div>
                    </aside>

                    {/* --------- CONTENU PRINCIPAL --------- */}
                    <main className="playlist-main">
                        {selectedPlaylist ? (
                            <>
                                <header className="playlist-header">
                                    <div className="playlist-cover-wrapper">
                                        {selectedPlaylist.chemin_image ? (
                                            <img
                                                src={selectedPlaylist.chemin_image}
                                                alt={`Illustration de la playlist ${selectedPlaylist.nom_liste}`}
                                            />
                                        ) : (
                                            <div className="playlist-cover-fallback">
                                                <span>♪</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="playlist-header-texts">
                                        <span className="playlist-header-label">Playlist</span>
                                        <h1 className="playlist-header-title">
                                            {selectedPlaylist.nom_liste}
                                        </h1>
                                        <p className="playlist-header-description">
                                            {selectedPlaylist.description_liste}
                                        </p>

                                        <div className="playlist-header-meta">
                                            <button
                                                type="button"
                                                className="playlist-play-button"
                                                aria-label={
                                                    isPlaying
                                                        ? "Mettre en pause"
                                                        : "Lire la playlist"
                                                }
                                                onClick={handlePlayPlaylist}
                                            >
                                                <i
                                                    className={
                                                        isPlaying
                                                            ? "bi bi-pause-fill"
                                                            : "bi bi-play-fill"
                                                    }
                                                ></i>
                                            </button>
                                            <span className="playlist-header-creator">
                                                Créée par {selectedPlaylist.nom_createur}
                                            </span>
                                            <span className="playlist-header-count">
                                                • {selectedPlaylist.musiques.length} piste
                                                {selectedPlaylist.musiques.length > 1 ? "s" : ""}
                                            </span>

                                            <div className="playlist-header-actions">
                                                {/* Bouton lecture aléatoire */}
                                                <button
                                                    type="button"
                                                    className={
                                                        "playlist-action-btn" +
                                                        (isShuffled
                                                            ? " playlist-action-btn--active"
                                                            : "")
                                                    }
                                                    onClick={handleShuffle}
                                                    aria-label="Aléatoire"
                                                    title="Aléatoire"
                                                >
                                                    <i className="bi bi-shuffle"></i>
                                                </button>

                                                {/* Bouton de tri avec menu déroulant */}
                                                <button
                                                    type="button"
                                                    className={
                                                        "playlist-action-btn" +
                                                        (sortBy !== "custom"
                                                            ? " playlist-action-btn--active"
                                                            : "")
                                                    }
                                                    aria-label="Trier"
                                                    title="Trier"
                                                >
                                                    <i className="bi bi-arrow-down-up"></i>

                                                    <div className="sort-menu">
                                                        <div
                                                            className={
                                                                "sort-menu-item" +
                                                                (sortBy === "custom"
                                                                    ? " sort-menu-item--active"
                                                                    : "")
                                                            }
                                                            onClick={() => handleSort("custom")}
                                                        >
                                                            <span>Ordre personnalisé</span>
                                                            {sortBy === "custom" && (
                                                                <i
                                                                    className={
                                                                        "bi " +
                                                                        (sortOrder === "asc"
                                                                            ? "bi-arrow-up-short"
                                                                            : "bi-arrow-down-short")
                                                                    }
                                                                    style={{ marginLeft: "8px" }}
                                                                ></i>
                                                            )}
                                                        </div>
                                                        <div
                                                            className={
                                                                "sort-menu-item" +
                                                                (sortBy === "title"
                                                                    ? " sort-menu-item--active"
                                                                    : "")
                                                            }
                                                            onClick={() => handleSort("title")}
                                                        >
                                                            <span>Titre</span>
                                                            {sortBy === "title" && (
                                                                <i
                                                                    className={
                                                                        "bi " +
                                                                        (sortOrder === "asc"
                                                                            ? "bi-arrow-up-short"
                                                                            : "bi-arrow-down-short")
                                                                    }
                                                                    style={{ marginLeft: "8px" }}
                                                                ></i>
                                                            )}
                                                        </div>
                                                        <div
                                                            className={
                                                                "sort-menu-item" +
                                                                (sortBy === "artist"
                                                                    ? " sort-menu-item--active"
                                                                    : "")
                                                            }
                                                            onClick={() => handleSort("artist")}
                                                        >
                                                            <span>Artiste</span>
                                                            {sortBy === "artist" && (
                                                                <i
                                                                    className={
                                                                        "bi " +
                                                                        (sortOrder === "asc"
                                                                            ? "bi-arrow-up-short"
                                                                            : "bi-arrow-down-short")
                                                                    }
                                                                    style={{ marginLeft: "8px" }}
                                                                ></i>
                                                            )}
                                                        </div>
                                                        <div
                                                            className={
                                                                "sort-menu-item" +
                                                                (sortBy === "album"
                                                                    ? " sort-menu-item--active"
                                                                    : "")
                                                            }
                                                            onClick={() => handleSort("album")}
                                                        >
                                                            <span>Album</span>
                                                            {sortBy === "album" && (
                                                                <i
                                                                    className={
                                                                        "bi " +
                                                                        (sortOrder === "asc"
                                                                            ? "bi-arrow-up-short"
                                                                            : "bi-arrow-down-short")
                                                                    }
                                                                    style={{ marginLeft: "8px" }}
                                                                ></i>
                                                            )}
                                                        </div>
                                                    </div>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </header>

                                <section className="playlist-tracks">
                                    <div className="tracks-header-row">
                                        <span className="tracks-col-number">#</span>
                                        <span className="tracks-col-title">Titre</span>
                                        <span className="tracks-col-artist">Artiste</span>
                                        <span className="tracks-col-album">Album</span>
                                        <span className="tracks-col-duration">Durée</span>
                                        <span className="tracks-col-more-header"></span>
                                    </div>

                                    <ul className="tracks-list">
                                        {displayedTracks.map((track, index) => (
                                            <li
                                                key={track.id_musique}
                                                className={
                                                    "tracks-row" +
                                                    (track.id_musique === selectedTrackId
                                                        ? " tracks-row--current"
                                                        : "")
                                                }
                                                onClick={() =>
                                                    handlePlayTrack(track.id_musique)
                                                }
                                            >
                                                <span className="tracks-col-number">
                                                    {index + 1}
                                                </span>
                                                <span className="tracks-col-title">
                                                    {track.titre}
                                                </span>
                                                <span className="tracks-col-artist">
                                                    {track.artiste}
                                                </span>
                                                <span className="tracks-col-album">
                                                    <span className="tracks-col-album-text">
                                                        {track.album}
                                                    </span>
                                                </span>
                                                <span className="tracks-col-duration">
                                                    {track.duree_texte}
                                                </span>
                                                <span className="tracks-col-more">
                                                    <button
                                                        type="button"
                                                        className="tracks-col-more-btn"
                                                        aria-label="Plus d'options"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <i className="bi bi-three-dots"></i>

                                                        <div className="track-options-menu">
                                                            <div className="track-options-item" onClick={() => {
                                                                setMusiqueAjout(track.id_musique);
                                                                setModalOuvert(true);
                                                            }}>
                                                                <i className="bi bi-plus-circle track-options-icon"></i>
                                                                <span>Ajouter à une playlist</span>
                                                            </div>
                                                            <div className="track-options-item">
                                                                <i className="bi bi-heart track-options-icon"></i>
                                                                <span>Ajouter aux favoris</span>
                                                            </div>
                                                            <div className="track-options-divider"></div>
                                                            <div className="track-options-item track-options-item--danger"
                                                                onClick={() => retraitMusique(track.id_musique)}>
                                                                <i className="bi bi-trash track-options-icon"></i>
                                                                <span>
                                                                    Retirer de cette playlist
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </button>
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            </>
                        ) : (
                            <div className="playlist-empty-state">
                                <p>Sélectionne une playlist dans la colonne de gauche.</p>
                            </div>
                        )}
                    </main>
                </div>


                {/* --------- MODAL POUR AJOUTER UNE MUSIQUE À UNE PLAYLIST --------- */}
                {modalOuvert && (
                    <div className="modal-overlay" onClick={() => setModalOuvert(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <h3>Ajouter à une playlist</h3>
                            <ul>
                                {playlists.map((pl) => (
                                    <li key={pl.id_liste_lecture}>
                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={idListe.includes(pl.id_liste_lecture)}
                                                onChange={() => deroulerPlaylists(pl.id_liste_lecture)}
                                            />
                                            {pl.nom_liste}
                                        </label>
                                    </li>
                                ))}
                            </ul>
                            <button onClick={ajourMusiqueListe}>Ajouter</button>
                        </div>
                    </div>
                )}


                {/* --------- LECTEUR VISUEL (toujours visible) --------- */}
                <div className="playlist-player">
                    <div className="player-track-info">
                        <div className="player-cover-mini">
                            {currentTrack ? currentTrack.titre.charAt(0) : "♪"}
                        </div>
                        <div className="player-texts">
                            <span className="player-title">
                                {currentTrack
                                    ? currentTrack.titre
                                    : "Aucune piste sélectionnée"}
                            </span>
                            <span className="player-artist">
                                {currentTrack ? currentTrack.artiste : ""}
                            </span>
                        </div>
                    </div>

                    <div className="player-center">
                        <div className="player-controls">
                            <button
                                type="button"
                                className="player-btn"
                                aria-label="Précédent"
                            >
                                <i className="bi bi-skip-start-fill"></i>
                            </button>
                            <button
                                type="button"
                                className="player-btn player-btn-main"
                                aria-label={isPlaying ? "Mettre en pause" : "Lecture"}
                                onClick={handleTogglePlay}
                            >
                                <i
                                    className={
                                        isPlaying
                                            ? "bi bi-pause-circle-fill"
                                            : "bi bi-play-circle-fill"
                                    }
                                ></i>
                            </button>
                            <button
                                type="button"
                                className="player-btn"
                                aria-label="Suivant"
                            >
                                <i className="bi bi-skip-end-fill"></i>
                            </button>
                        </div>

                        <div className="player-progress-wrapper">
                            <Barre_progression progress={0} onSeek={() => { }} />
                        </div>
                    </div>

                    <div className="player-right">
                        <div className="player-volume-wrapper">
                            <i className="bi bi-volume-up-fill player-volume-icon"></i>
                            <input
                                type="range"
                                className="player-volume-slider"
                                min="0"
                                max="100"
                                value={volume}
                                onChange={handleVolumeChange}
                                aria-label="Volume"
                                onClick={(e) => e.stopPropagation()}
                                onMouseDown={(e) => e.stopPropagation()}
                                onTouchStart={(e) => e.stopPropagation()}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
