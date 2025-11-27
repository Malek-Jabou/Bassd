// src/pages/artiste/ArtistePageWrapper.jsx
import { useParams } from "react-router-dom";
import Artiste from "./Artiste";

export default function ArtistePageWrapper() {
    const params = useParams();

    const { idArtiste } = params || {};

    const parsedId = parseInt(idArtiste, 10);

    if (!parsedId || Number.isNaN(parsedId)) {
        return <div>Artiste invalide dans l’URL.</div>;
    }

    return <Artiste idArtiste={parsedId} />;
}
