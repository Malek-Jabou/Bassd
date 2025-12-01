import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { recupererProfilUtilisateur } from "../../api/utilisateur";
import Artiste from "./Artiste";

export default function ArtistePageWrapper() {
    const { idArtiste } = useParams();

    const parsedId = parseInt(idArtiste, 10);
    if (!parsedId || Number.isNaN(parsedId)) {
        return <div>Artiste invalide dans l’URL.</div>;
    }

    const { data: utilisateurCourant, isPending } = useQuery({
        queryKey: ["profil_utilisateur"],
        queryFn: recupererProfilUtilisateur,
        staleTime: Infinity,
        cacheTime: Infinity,
    });

    if (isPending) {
        return <div>Chargement...</div>;
    }

    const estProprietaire =
        utilisateurCourant &&
        utilisateurCourant.role === "artiste" &&
        utilisateurCourant.id_utilisateur === parsedId;

    return (
        <Artiste
            idArtiste={parsedId}
            estProprietaire={estProprietaire}
            utilisateurCourant={utilisateurCourant}
        />
    );
}
