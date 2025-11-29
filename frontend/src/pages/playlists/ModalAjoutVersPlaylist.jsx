import "./ModalAjoutVersPlaylist.css";

export default function ModalAjoutVersPlaylist (setEstModalOuvert, playlists) {

    return <>
        <div className="modal-overlay" onClick={() => setEstModalOuvert(false)}>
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
    </>
}