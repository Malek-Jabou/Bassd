import { useState, useEffect } from "react";

export default function useArtiste(idArtiste) {
    const [artiste, setArtiste] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!idArtiste || Number.isNaN(idArtiste)) {
            console.warn("useArtiste appelé avec idArtiste invalide:", idArtiste);
            setLoading(false);
            return;
        }

        fetch(`http://127.0.0.1:8000/artiste/${idArtiste}/obtenir_artiste/`, {
            method: "GET",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((data) => {
                setArtiste(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Erreur en récupérant l'artiste :", err);
                setLoading(false);
            });
    }, [idArtiste]);

    return { artiste, loading };
}
