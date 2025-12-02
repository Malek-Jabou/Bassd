import axios from "axios";

export async function effectuerRecherche(motif) {
    if (!motif) {
        return {};
    }

    const { data } = await axios.get(`http://localhost:8000/recherche/${motif}`, {withCredentials: true});
    console.log(data);
    return data;
}
