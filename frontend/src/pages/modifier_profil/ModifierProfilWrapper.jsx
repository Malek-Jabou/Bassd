import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { recupererProfilUtilisateur } from "../../api/utilisateur";
import ModifierProfil from "./ModifierProfil";

export default function ModifierProfilWrapper() {
    const navigate = useNavigate();

    const { data, isPending, isError } = useQuery({
        queryKey: ["profil_utilisateur"],
        queryFn: recupererProfilUtilisateur,
    });

    useEffect(() => {
        if (!data) return;

        const role = (data.role || "").toLowerCase();

        if (role === "artiste") {
            // id_artiste = id_utilisateur
            navigate(`/artiste/${data.id_utilisateur}`);
        }
    }, [data, navigate]);

    if (isPending) {
        return <div>Chargement du profil...</div>;
    }

    if (isError || !data) {
        return <div>Impossible de charger le profil utilisateur.</div>;
    }

    const role = (data.role || "").toLowerCase();

    if (role !== "artiste") {
        return <ModifierProfil />;
    }

    return <div>Redirection vers votre page artiste...</div>;
}
