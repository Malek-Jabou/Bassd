import { telechargerMusique } from "../../api/musique";
import Dropdown from "../../components/Dropdown"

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

    const gererAjoutMusique = () => {
        setEstModalOuvert(true);
        setMusiqueAjout(idMusique);
    }

    const itemsMenuOptionsPiste = [
        { titre: "Ajouter à une playlist", onClick: gererAjoutMusique, classeIcone: "bi bi-plus-circle" },
        { titre: "Télécharger", onClick: () => telechargerMusique(idMusique), classeIcone: "bi bi-download" },
        { type: "divider" },
        { titre: "Retirer de cette playlist", onClick: () => retirerMusiqueAListe(idMusique), 
            classeIcone: "bi bi-trash3", danger: true}
    ];

    return <>
        <Dropdown itemsMenu={itemsMenuOptionsPiste} classeIcone={"bi bi-three-dots"}/>
    </>
}