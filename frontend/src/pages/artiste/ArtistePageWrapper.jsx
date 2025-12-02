import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { recupererProfilUtilisateur } from "../../api/utilisateur";
import Artiste from "./Artiste";

export default function ArtistePageWrapper() {
    const { idArtiste } = useParams();
    const parsedId = parseInt(idArtiste, 10);

    const { data: utilisateurCourant } = useQuery({
        queryKey: ["profil_utilisateur"],
        queryFn: recupererProfilUtilisateur,
        staleTime: Infinity,
        cacheTime: Infinity,
    });

    const estProprietaire =
        utilisateurCourant &&
        utilisateurCourant.id_utilisateur === parsedId;

    if (!parsedId || Number.isNaN(parsedId)) {
        return <div>Artiste invalide dans l’URL.</div>;
    }

    return (
        <Artiste
            idArtiste={parsedId}
            estProprietaire={estProprietaire}
            utilisateurCourant={utilisateurCourant}
        />
    );
}
