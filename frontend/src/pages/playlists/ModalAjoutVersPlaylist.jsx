import "./ModalAjoutVersPlaylist.css";

export default function ModalAjoutVersPlaylist ({ setEstModalOuvert, playlists, idListe, setIdListe, musiqueAjout }) {

    const deroulerPlaylists = (id) => {
        setIdListe((prev) =>
            prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
        );
    };

    const ajouterMusiqueAListe = async () => {
        if(!musiqueAjout) return;

        try {
            for (const playlistId of idListe) {
                await fetch(
                    `http://127.0.0.1:8000/liste/${playlistId}/ajouter_musique/${musiqueAjout}`,
                    {
                        method: "POST"
                    }
                );
            }
            setEstModalOuvert(false);
            setIdListe([]);

        } catch (error) {
            console.error("Oopsy:", error);
        }
    };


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
                <button onClick={ajouterMusiqueAListe}>Ajouter</button>
            </div>
        </div>
    </>
}