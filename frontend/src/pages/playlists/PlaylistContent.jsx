import BoutonPartagerListe from "../../components/BoutonPartagerListe";
import BoutonQueue from "../../components/BoutonQueue";
import BoutonVoirPlus from "./BoutonVoirPlus";
import ModalAjoutVersPlaylist from "./ModalAjoutVersPlaylist";
import "./PlaylistContent.css";

import { Link, useNavigate } from "react-router-dom";

export default function PlaylistContent({
    playlists,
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
    estModalOuvert,
    setEstModalOuvert,
    idListe,
    setIdListe,
    musiqueAjout,
    setMusiqueAjout,
    setIsPlaying
}) {

    const navigate = useNavigate();

    const addToQueueNext = (track) => {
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
        <main className="playlist-main overflow-y-auto container-fluid">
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
                    <h1>{selectedPlaylist.nom_liste}</h1>
                    <p className="playlist-header-description">{selectedPlaylist.description}</p>

                    <div className="playlist-header-meta">
                        <button
                            type="button"
                            className="playlist-play-button"
                            onClick={handlePlayPlaylist}
                        >
                            <i className={isPlaying ? "bi bi-pause-fill" : "bi bi-play-fill"} />
                        </button>

                        <div className="description-createur">
                            <span>Créée par </span>
                            <span className="nom-createur">{selectedPlaylist.nom_createur}</span>
                        </div>

                        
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

                            <button 
                                type="button"
                                className="playlist-action-btn"
                                onClick={() => {navigate(`/modifier_info_liste/${selectedPlaylist.id_liste}`)}}
                            >
                                <i className="bi bi-pencil-fill"></i>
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
                    <span className="tracks-col-more"></span>
                </div>

                <ul className="tracks-list">
                    {displayedTracks.map((track, idx) => (
                        <div  className="fix-list-musique" key={track.id_musique}>
                            <div className="fix-elem-list-musique">
                        <li
                            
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

                            <div className="tracks-col-title">
                                <img className="track-image" src={track.chemin_image} alt={track.titre} />
                                <span className="titre-musique">{track.titre}</span>
                            </div>

                            <span className="tracks-col-artist">
                                <Link
                                    to={`/artiste/${track.id_artiste}`}
                                    className="tracks-col-artist-text"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {track.nom_artiste}
                                </Link>
                            </span>

                            <span className="tracks-col-album">
                                <Link 
                                    to={`/album/${track.id_album}`} 
                                    className="tracks-col-album-text"
                                >
                                    {track.nom_album}
                                </Link>
                            </span>
                            <span className="tracks-col-duration">
                                {Math.floor(track.duree / 60)}:
                                {String(track.duree % 60).padStart(2, "0")}
                            </span>

                        </li>
                            </div>

                        <div className="fix-elem-list-musique-more">
                                                       <span className="tracks-col-more">
                                <BoutonVoirPlus setEstModalOuvert={setEstModalOuvert} idListe={selectedPlaylist.id_liste} 
                                    musique={track} setMusiqueAjout={setMusiqueAjout} addToQueueNext={addToQueueNext}/>
                            </span>
                        </div>

                        </div>
                    ))}
                </ul>
            </section>

            {estModalOuvert && <ModalAjoutVersPlaylist setEstModalOuvert={setEstModalOuvert} playlists={playlists}
                                    idListe={idListe} setIdListe={setIdListe} musiqueAjout={musiqueAjout}/> }
        </main>
    );
}                                 