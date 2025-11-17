import { create } from "zustand";

export const useProfilStore = create((set) => ({

    profil: {
        nom_utilisateur: "",
        courriel: "",
        biographie: "",
        pays: "",
    },
    estConnecte: null,
    obtenirProfil: async () => {
        fetch("http://localhost:8000/utilisateur_courant/", {
            credentials: "include", 
          })
        .then(reponse => reponse.json())
        .then(donnees => set({profil: donnees, estConnecte: true}));
    },
    clearProfil: () => {
        set({profil: {nom_utilisateur: "", courriel: "", 
            biographie: "", pays: ""}, estConnecte: false}) 
    }
}));