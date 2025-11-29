import BoutonPartagerListe from "../../components/BoutonPartagerListe";
import BoutonQueue from "../../components/BoutonQueue";
import { Link } from "react-router-dom";


export default function PlaylistContent({
    selectedPlaylist,
    selectedTrackId,
    isPlaying,
    handlePlayPlaylist,
    handleSort,
    isShuffled,
    handleShuffle,
    sortBy,
    sortOrder,
    displayedTracks,
    handlePlayTrack,
    queue,
    setQueue,
    setSelectedTrackId,
    setMusicListIndex,
}) {
    if (!selectedPlaylist) {
        return (
            <main className="playlist-main">
                <div className="playlist-empty-state">
                    <p>Sélectionne une playlist dans la colonne de gauche.</p>
                </div>
            </main>
        );
    }

    return (
        <main className="playlist-main">
            <header className="playlist-header">
                <div className="playlist-cover-wrapper">
                    {selectedPlaylist.chemin_image ? (
                        <img src={selectedPlaylist.chemin_image} />
                    ) : (
                        <div className="playlist-cover-fallback">♪</div>
                    )}
                </div>

                <div className="playlist-header-texts">
                    <span className="playlist-header-label">Playlist</span>
                    <h1>{selectedPlaylist.nom_liste}</h1>
                    <p>{selectedPlaylist.description_liste}</p>

                    <div className="playlist-header-meta">
                        <button
                            type="button"
                            className="playlist-play-button"
                            onClick={handlePlayPlaylist}
                        >
                            <i className={isPlaying ? "bi bi-pause-fill" : "bi bi-play-fill"} />
                        </button>

                        <span>Créée par {selectedPlaylist.nom_createur}</span>
                        <span>• {selectedPlaylist.musiques.length} piste(s)</span>

                        <div className="playlist-header-actions">
                            <button
                                type="button"
                                className={
                                    "playlist-action-btn" +
                                    (sortBy !== "custom" ? " playlist-action-btn--active" : "")
                                }
                            >
                                <i className="bi bi-arrow-down-up"></i>
                                <div className="sort-menu">
                                    {["custom", "title", "artist", "album"].map((type) => (
                                        <div
                                            key={type}
                                            className={
                                                "sort-menu-item" +
                                                (sortBy === type ? " sort-menu-item--active" : "")
                                            }
                                            onClick={() => handleSort(type)}
                                        >
                                            <span>
                                                {type === "custom"
                                                    ? "Ordre personnalisé"
                                                    : type[0].toUpperCase() + type.slice(1)}
                                            </span>
                                            {sortBy === type && (
                                                <i
                                                    className={
                                                        "bi " +
                                                        (sortOrder === "asc"
                                                            ? "bi-arrow-up-short"
                                                            : "bi-arrow-down-short")
                                                    }
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </button>

                            <button
                                type="button"
                                className={
                                    "playlist-action-btn" +
                                    (isShuffled ? " playlist-action-btn--active" : "")
                                }
                                onClick={handleShuffle}
                            >
                                <i className="bi bi-shuffle" />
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
                    {displayedTracks.map((track, idx) => (
                        <li
                            key={track.id_musique}
                            className={
                                "tracks-row" +
                                (track.id_musique === selectedTrackId ? " tracks-row--current" : "")
                            }
                            onClick={() => {
                                handlePlayTrack(track.id_musique);
                                setMusicListIndex(idx);
                            }}
                        >
                            <span className="tracks-col-number">{idx + 1}</span>
                            <span className="tracks-col-title">{track.titre}</span>
                            <span className="tracks-col-artist">{track.nom_artiste}</span>
                            <span className="tracks-col-album">
                                <Link 
                                    to={`/album/${track.id_album}`} 
                                    className="tracks-col-album-text"
                                >
                                    {track.nom_album}
                                </Link>
                            </span>
                            <span className="tracks-col-duration">
                                {Math.floor(track.duree / 60)}:{track.duree % 60}
                            </span>

                            {/*Peut-être à mettre dans son propre composant (option see more)!*/}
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
        </main>
    );
}                                 