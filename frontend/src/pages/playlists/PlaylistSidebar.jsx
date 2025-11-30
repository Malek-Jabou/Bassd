import "./PlaylistSidebar.css";
import LogoBassd from "../../components/LogoBassd";

export default function PlaylistSidebar({ playlists, selectedPlaylistId, onSelectPlaylist }) {
    return (
        <aside className="playlist-sidebar">

            <LogoBassd />

            <hr class="playlist-sidebar-divider" />
            
            <h2 className="playlist-sidebar-title">Vos playlists</h2>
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
