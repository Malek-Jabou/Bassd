import axios from "axios";

export async function deconnecterUtilisateur() {
    await axios.post("http://localhost:8000/deconnecter", {}, {withCredentials: true});
}

export async function recupererProfilUtilisateur() {
    const { data } = await axios.get("http://localhost:8000/utilisateur_courant/", {
        withCredentials: true,
    })
    return data;
}