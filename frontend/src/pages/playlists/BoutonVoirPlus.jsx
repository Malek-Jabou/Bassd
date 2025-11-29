import "./BoutonVoirPlus.css";
import { telechargerMusique } from "../../api/musique";

export default function BoutonVoirPlus({ setEstModalOuvert, idListe, idMusique, setMusiqueAjout }) {

    const retirerMusiqueAListe = async (idMusique) => {
        try {
            const res = await fetch(
                `http://127.0.0.1:8000/liste/${idListe}/supprimer_musique/${idMusique}`,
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

    return <>

        <div className="dropdown">
            <button
                type="button"
                className="tracks-col-more-btn"
                data-bs-toggle="dropdown" 
                aria-expanded="false"
                aria-label="Plus d'options"
            >
                <i className="bi bi-three-dots"></i>
            </button>

            <ul className="dropdown-menu track-options-menu">
                <li>
                    <button 
                        className="dropdown-item track-options-item" 
                        onClick={() => {
                            setEstModalOuvert(true);
                            setMusiqueAjout(idMusique);
                        }}
                    >
                        <i className="bi bi-plus-circle"></i>
                        Ajouter à une playlist
                    </button>
                </li>

                <li>
                    <button 
                        className="dropdown-item track-options-item" 
                        onClick={() => {
                            telechargerMusique(idMusique)
                        }}
                    >
                        <i class="bi bi-download"></i>
                        Télécharger
                    </button>
                </li>


                <li><button className="dropdown-item track-options-item">
                    <i className="bi bi-list"></i>
                    Ajouter à la file d'attente
                </button></li>

                <li><hr className="dropdown-divider track-options-divider" /></li>

                <li>
                    <button 
                        className="dropdown-item track-options-item danger"
                        onClick={() => {
                            retirerMusiqueAListe(idMusique);
                        }}
                    >
                        <i className="bi bi-trash3"></i>
                        Retirer de cette playlist
                    </button>
                </li>
            </ul>
        </div>

    </>
}