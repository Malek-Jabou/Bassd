import { useMutation } from "@tanstack/react-query";
import { creerListeLecture } from "../../api/liste_lecture";

import "./PlaylistSidebar.css";
import LogoBassd from "../../components/LogoBassd";

export default function PlaylistSidebar({ playlists, selectedPlaylistId, setSelectedPlaylistId, onSelectPlaylist, setVueActuelle }) {

    const { mutate: creerListe } = useMutation({
        mutationFn: creerListeLecture,
        onSuccess: (data) => {
            setSelectedPlaylistId(data.id_liste);
            setVueActuelle("playlist");
        }
      });

    return (
        <aside className="playlist-sidebar">

            <LogoBassd />

            <hr class="playlist-sidebar-divider" />


            <div className="sidebar-header">

                <h2 className="playlist-sidebar-title">Vos playlists</h2>

                <div className="dropdown">

                    <button
                        type="button"
                        className="playlist-create-toggle"
                        data-bs-toggle="dropdown" 
                        aria-expanded="false"
                        aria-label="créer liste lecture"
                    >
                        <i className="bi bi-plus-lg"></i>
                    </button>

                    <ul className="dropdown-menu playlist-create">
                        <li>
                            <button 
                                className="dropdown-item playlist-create-option" 
                                onClick={creerListe}
                            >
                                <i className="bi bi-music-note-list"></i>
                                Créer une nouvelle liste
                            </button>
                        </li>
                    </ul>

                </div>
            </div>


            
           
            <ul className="playlist-list">
                {playlists.map(pl => (
                    <li
                        key={pl.id_liste}
                        className={
                            "playlist-item" +
                            (pl.id_liste === selectedPlaylistId ? " playlist-item--active" : "")
                        }
                        onClick={() => onSelectPlaylist(pl.id_liste)}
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
                                {pl.nom_liste}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </aside>
    );
}
