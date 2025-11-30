import { useEffect, useState } from "react";
import MenuNavigation from "../../components/MenuNavigation";
import Joueur_musique from "../../components/controles/Joueur_musique";
import BoutonPartagerListe from "../../components/BoutonPartagerListe"

import "./Playlists.css";
import { useQuery } from "@tanstack/react-query";
import { recupererListeComplete, recupererMetadonneesListe } from "../../api/liste_lecture";

import { MOCK_METADONNEES, MOCK_PLAYLIST_COMPLETE, MOCK_PLAYLIST_CHILL } from "../../mocks/playliste_mock";
import BoutonQueue from "../../components/BoutonQueue";
import { Link } from "react-router-dom";

// --- MOCK OBJECT ---
const MOCK_UTILISATEUR = {
    id_utilisateur: 1,
    nom_utilisateur: "EvaB",
};

export default function Playlist() {
    const mockMode = false; // true pour utiliser les mocks, false pour l'API réelle sauf si API indisponible aka pour venv, la ca renvoie toujours les mocks

    const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
    const [selectedTrackId, setSelectedTrackId] = useState(null);

    function getMockPlaylist(id) {
        if (id === 1) return MOCK_PLAYLIST_COMPLETE;
        if (id === 2) return MOCK_PLAYLIST_CHILL;
        return MOCK_PLAYLIST_COMPLETE;
    }

    const useMockableQuery = (queryKey, apiFn, mockValue, enabled = true) => {
        const { data, error, isLoading } = useQuery({
            queryKey,
            queryFn: apiFn,
            enabled: enabled && !mockMode,        // désactive la requête si mockMode est ON pour evite des problemes
            retry: mockMode ? false : 1,
        });

        // mockMode ON  → Retourne toujours la valeur mock
        // mockMode OFF → retourne la donnée API si disponible, sinon la valeur mock
        return {
            data: mockMode ? mockValue : data ?? mockValue,
            isLoading,
            error,
        };
    };

    const { data: playlists } = useMockableQuery(
        ["metadonnees_liste"],
        recupererMetadonneesListe,
        MOCK_METADONNEES
    );

    useEffect(() => {
        if (playlists.length > 0) {
            setSelectedPlaylistId(playlists[0].id_liste);
        }
    }, [playlists]);

    const { data: selectedPlaylist } = useMockableQuery(
        ["liste_complete", selectedPlaylistId],
        () => recupererListeComplete(selectedPlaylistId),
        getMockPlaylist(selectedPlaylistId),
        !!selectedPlaylistId
    );

    useEffect(() => {
        if (selectedPlaylist?.musiques?.length > 0) {
            setSelectedTrackId(selectedPlaylist.musiques[0].id_musique);
        }
    }, [selectedPlaylist]);

    const [isShuffled, setIsShuffled] = useState(false);
    const [sortBy, setSortBy] = useState("custom"); // personnalisé, titre, artiste, album
    const [isPlaying, setIsPlaying] = useState(false);

    const [idListe, setIdListe] = useState([]);
    const [modalOuvert, setModalOuvert] = useState(false);
    const [musiqueAjout, setMusiqueAjout] = useState(null);
    const [sortOrder, setSortOrder] = useState("asc"); // asc | desc

    const [musicListIndex, setMusicListIndex] = useState(0);

    const [queue, setQueue] = useState([]);
    const [lastPlayedPlaylistId, setLastPlayedPlaylistId] = useState(null);

    const currentTrack =
        selectedPlaylist?.musiques?.find((m) => m.id_musique === selectedTrackId) ??
        null;

    const displayedTracks = selectedPlaylist
        ? getSortedTracks(selectedPlaylist.musiques)
        : [];

    function handleSelectPlaylist(id) {
        setSelectedPlaylistId(id);
        if (selectedPlaylist && selectedPlaylist.musiques.length > 0) {
            setSelectedTrackId(selectedPlaylist.musiques[0].id_musique);
        } else {
            setSelectedTrackId(null);
        }
    }

    function handleShuffle() {
        setIsShuffled(prev => {
            const newShuffle = !prev;
        
            // If shuffle is being enabled, shuffle the queue
            if (newShuffle && queue.length > 0) {
                const shuffledQueue = [...queue];
                for (let i = shuffledQueue.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [shuffledQueue[i], shuffledQueue[j]] = [shuffledQueue[j], shuffledQueue[i]];
                }
                setQueue(shuffledQueue);
                setMusicListIndex(0);
                setSelectedTrackId(shuffledQueue[0].id_musique);
            }
        
            // If shuffle is being disabled, restore original order from selectedPlaylist
            if (!newShuffle && selectedPlaylist?.musiques) {
                setQueue([...selectedPlaylist.musiques]);
                setMusicListIndex(0);
                setSelectedTrackId(selectedPlaylist.musiques[0].id_musique);
            }
        
            return newShuffle;
        });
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
        if (!selectedPlaylist) return;
        
        // nouvelle playlist sélectionnée → démarrer la lecture depuis le début
        if (selectedPlaylist.id_liste !== lastPlayedPlaylistId) {
            const tracks = selectedPlaylist.musiques;
            setQueue(tracks);
            setSelectedTrackId(tracks[0]?.id_musique ?? null);
            setLastPlayedPlaylistId(selectedPlaylist.id_liste);
            setIsPlaying(true);
            return;
        }
    
        // meme playlist que celle en cours de lecture → basculer play/pause
        setIsPlaying(prev => !prev);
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
                sorted.sort((a, b) => factor * a.nom_artiste.localeCompare(b.nom_artiste));
                break;
            case "album":
                sorted.sort((a, b) => factor * a.nom_album.localeCompare(b.nom_album));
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
                `http://127.0.0.1:8000/liste/${selectedPlaylist.id_liste}/supprimer_musique/${trackId}`,
                {
                    method: "DELETE"
                }
            );

            // update l'affichage si succes
            if (res.ok) {
                window.location.reload();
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
                    `http://127.0.0.1:8000/liste/${playlistId}/ajouter_musique/${musiqueAjout}`,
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

    function handlePlayTrack(trackId) {
        if (!selectedPlaylist?.musiques) return;

        const tracks = selectedPlaylist.musiques;
        const index = tracks.findIndex(t => t.id_musique === trackId);

        if (index === -1) return;

        const rotatedQueue = [
            ...tracks.slice(index),
            ...tracks.slice(0, index) 
        ];

        setQueue(rotatedQueue);
        setSelectedTrackId(trackId);
        setMusicListIndex(0); 
        setIsPlaying(true);
        setLastPlayedPlaylistId(selectedPlaylist.id_liste);
    }


    function addToQueueNext(track) {
        setQueue(prevQueue => {
            if (prevQueue.length === 0) {
                setSelectedTrackId(track.id_musique);
                setIsPlaying(true);
                return [track];
            }

            const currentTrack = prevQueue[0];
            const filtered = prevQueue.filter(t => t.id_musique !== track.id_musique);
            return [currentTrack, track, ...filtered.slice(1)];
        });
    }

    return (
        <div className="playlist-page">
            <MenuNavigation />

            <div className="playlist-layout">
                {/* --------- BARRE LATÉRALE : VOS PLAYLISTS --------- */}
                <aside className="playlist-sidebar">
                    <h2 className="playlist-sidebar-title">Vos playlists</h2>
                    <ul className="playlist-list">
                        {playlists.map((pl) => (
                            <li
                                key={pl.id_liste}
                                className={
                                    "playlist-item" +
                                    (pl.id_liste === selectedPlaylistId
                                        ? " playlist-item--active"
                                        : "")
                                }
                                onClick={() => handleSelectPlaylist(pl.id_liste)}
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
                                            {pl.nom_liste}
                                        </span>
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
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
                                            <BoutonPartagerListe />
                                            <BoutonQueue
                                                queue={queue}
                                                setQueue={setQueue}
                                                selectedTrackId={selectedTrackId}
                                                setSelectedTrackId={setSelectedTrackId}
                                                setIndiceChansonJouee={setMusicListIndex}
                                            />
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
                                            onClick={() => {
                                                handlePlayTrack(track.id_musique);
                                                setMusicListIndex(index);
                                            }}
                                        >
                                            <span className="tracks-col-number">
                                                {index + 1}
                                            </span>
                                            <span className="tracks-col-title">
                                                {track.titre}
                                            </span>
                                            <span className="tracks-col-artist">
  {console.log("artist link path:", `/artiste/${track.id_artiste}`, "id_artiste:", track.id_artiste)}
                                                <Link
                                                    to={`/artiste/${track.id_artiste}`}
                                                    className="tracks-col-artist-link"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
    {track.nom_artiste}
  </Link>
</span>


                                            <span className="tracks-col-album">
                                                <Link
                                                    to={`/album/${track.id_album}`}
                                                    style={{ color: "inherit" }}
                                                    className="tracks-col-album-text"
                                                >
                                                    {track.nom_album}
                                                </Link>
                                            </span>
                                            <span className="tracks-col-duration">
                                                {Math.floor(track.duree / 60)}:{track.duree % 60}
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
                                                        <div className="track-options-item"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                addToQueueNext(track);
                                                            }}
                                                        >
                                                            <i className="bi bi-fast-forward track-options-icon"></i>
                                                            <span>Ajouter a la file d'attente</span>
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
                                <li key={pl.id_liste}>
                                    <label>
                                        <input
                                            type="checkbox"
                                            checked={idListe.includes(pl.id_liste)}
                                            onChange={() => deroulerPlaylists(pl.id_liste)}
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


            {selectedPlaylist && musicListIndex != null &&
                <Joueur_musique listeEcoutee={queue}
                    indiceChansonJouee={0}
                    onNextTrack={(nextTrackId, nextIndex) => {
                        setSelectedTrackId(nextTrackId);
                        setMusicListIndex(nextIndex);

                        setQueue(prev => {
                            const current = prev.find(t => t.id_musique === nextTrackId);
                            const rest = prev.filter(t => t.id_musique !== nextTrackId);
                            return [current, ...rest];
                        });
                    }}
                    onPrevTrack={(prevTrackId, prevIndex) => {
                        setSelectedTrackId(prevTrackId);
                        setMusicListIndex(prevIndex);

                        setQueue(prev => {
                            const current = prev.find(t => t.id_musique === prevTrackId);
                            const rest = prev.filter(t => t.id_musique !== prevTrackId);
                            return [current, ...rest];
                        });
                    }}
                    isShuffled={isShuffled}
                    handleShuffle={handleShuffle}
                />
            }

        </div>
    );
}
