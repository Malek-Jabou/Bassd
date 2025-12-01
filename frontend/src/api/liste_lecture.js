import axios from "axios";

export async function creerListeLecture() {
    const { data } = await axios.post("http://localhost:8000/liste/creer_liste", 
        {}, {withCredentials: true
    });
    return data;
}

export async function supprimerListeLecture(id_liste) {
    const { data } = await axios.post(`http://localhost:8000/liste/supprimer_liste/${id_liste}`, 
        {}, {withCredentials: true
    });
    return data;
}

export async function recupererMetadonneesListe() {
    const { data } = await axios.get("http://localhost:8000/liste/obtenir_metadonnees/", {
        withCredentials: true,
    })
    return data;
}

export async function recupererListeComplete(id_liste) {
    const { data } = await axios.get("http://localhost:8000/liste/" + id_liste + "/obtenir_liste/", {
        withCredentials: true,
    })
    return data;
}