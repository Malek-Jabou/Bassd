import { useMutation, useQueryClient } from "@tanstack/react-query";
import { creerListeLecture } from "../../api/liste_lecture";
import { supprimerListeLecture } from "../../api/liste_lecture";

import "./PlaylistSidebar.css";
import LogoBassd from "../../components/LogoBassd";
import Dropdown from "../../components/Dropdown";

export default function PlaylistSidebar({ playlists, selectedPlaylistId, setSelectedPlaylistId, onSelectPlaylist, setVueActuelle }) {

    const queryClient = useQueryClient();

    const { mutate: creerListe } = useMutation({
        mutationFn: creerListeLecture,
        onSuccess: (data) => {
            setSelectedPlaylistId(data.id_liste);
            setVueActuelle("playlist");
        }
    });

    const { mutate: supprimerListe } = useMutation({
        mutationFn: (idListe) => supprimerListeLecture(idListe),
        onSuccess: (_, idEnleve) => {
            queryClient.setQueryData(["metadonnees_liste"], old => (old ?? []).filter(pl => pl.id_liste !== idEnleve));
        },
    });

    const itemsMenuCreationListe = [
        { titre: "Créer nouvelle liste", onClick: creerListe, classeIcone: "bi bi-music-note-list" },
    ];

    const itemsMenuAutreListe = [
        { titre: "Supprimer liste", onClick: () => supprimerListe(pl.id_liste), classeIcone: "bi bi-trash3", danger: true },
    ];
    

    return (
        <aside className="playlist-sidebar">

            <LogoBassd />

            <hr className="playlist-sidebar-divider" />


            <div className="sidebar-header">

                <h2 className="playlist-sidebar-title">Vos playlists</h2>

                <Dropdown itemsMenu={itemsMenuCreationListe} classeIcone={"bi bi-plus-lg"}/>
            </div>


            
           
            <ul className="playlist-list overflow-y-auto overflow-x-hidden">
                {playlists.map(pl => {

                    const itemsMenuAutreListe = [
                        { titre: "Supprimer liste", onClick: () => supprimerListe(pl.id_liste), classeIcone: "bi bi-trash3", danger: true },
                    ];

                    return (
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

                            <Dropdown itemsMenu={itemsMenuAutreListe} classeIcone={"bi bi-three-dots"} />
                        </li>
                    )})
                }
            </ul>
        </aside>
    );
}
