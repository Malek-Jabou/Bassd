import './ModifierProfil.css';
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

export default function ModifierProfil() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [toast, setToast] = useState("");
    const [userId, setUserId] = useState(null);

    const [donneesForm, setDonneesForm] = useState({
        nom: "",
        courriel: "",
        mot_de_passe: "",
        bio: "",
        role: "auditeur",
    });

    const [erreurs, setErreurs] = useState({
        courriel: "",
        general: ""
    });

    const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);

    // prend les données en fct de user connecté
    useEffect(() => {
        fetch("http://localhost:8000/utilisateur_courant/", {
            credentials: "include"
        })
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then(data => {
                setUserId(data.id_utilisateur || null);

                setDonneesForm({
                    nom: data.nom_utilisateur || "",
                    courriel: data.courriel || "",
                    mot_de_passe: "",
                    bio: data.bio || "",
                    role: data.role || "auditeur",
                });
            })
            .catch(err => {
                console.error("Récupération Kaput:", err);
            });
    }, []);

    // vérification lors de changements dans le formulaire
    function changement(e) {
        const { name, value } = e.target;

        setDonneesForm(prev => ({ ...prev, [name]: value }));

        if (name === "courriel") {
            const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

            setErreurs(prev => ({
                ...prev,
                courriel: regexEmail.test(value) ? "" : "Format de courriel invalide"
            }));
        }
    }

    // on revérifie avant d'envoyer les données que tout les champs sont appropriés
    function validerForm(data) {
        const errors = {};
        let aErreur = false;

        if (!data.nom.trim() || !data.courriel.trim() || !data.mot_de_passe.trim()) {
            errors.general = "Veuillez remplir tous les champs obligatoires.";
            aErreur = true;
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (data.courriel && !regexEmail.test(data.courriel)) {
            errors.courriel = "Format d'email invalide.";
            aErreur = true;
        }

        return { aErreur, errors };
    }

    // envoie les données vers le backend
    async function envoyerDonnee(donneesForm) {
        try {
            const resultat = await fetch(`http://localhost:8000/modification_profil/`, {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(donneesForm)
            });

            const data = await resultat.json();

            if (resultat.ok) {
                return { ok: true, message: data[0] || "Succès des modifications." };
            } else {
                return { ok: false, message: data[0] || "Erreur lors de la modification." };
            }

        } catch (err) {
            console.error("Serveur kaput:", err);
            return { ok: false, message: err.message };
        }
    }

    // methode parent des vérifications et de l'envoie. S'assure de pas reload la page si un problème survient
    async function soumission(e) {
        e.preventDefault();

        const { aErreur, errors } = validerForm(donneesForm);
        setErreurs(errors);

        if (aErreur) return;

        const resultat = await envoyerDonnee(donneesForm);

        console.log("Réponse API:", resultat);
        console.log("Données envoyées:", donneesForm);

        if (resultat.ok) {
            // ✅ IMPORTANT : on invalide le cache du profil pour que le rôle soit mis à jour partout
            queryClient.invalidateQueries({ queryKey: ["profil_utilisateur"] });

            setToast("Modifications complétées avec succès!");

            setTimeout(() => setToast(""), 2000);
            setTimeout(() => navigate("/profil"), 1000);
        }
    }

    /* DÉBUT DE LA PAGE HTML */

    return (
        <div>
            <form className="formulaire" onSubmit={soumission}>
                <h2>Modifier le Profil</h2>

                <p className="erreur-texte">
                    {erreurs.courriel || ""}
                </p>
                <p className="erreur-texte">
                    {erreurs.general || ""}
                </p>

                <label>
                    Nom d'utilisateur
                    <input
                        name="nom"
                        value={donneesForm.nom}
                        onChange={changement}
                        type="text"
                    />
                </label>

                <label>
                    Courriel
                    <input
                        name="courriel"
                        value={donneesForm.courriel}
                        onChange={changement}
                        type="email"
                        className={erreurs.courriel ? "input-erreur" : ""}
                    />
                </label>

                <label>
                    Rôle
                    <select
                        name="role"
                        value={donneesForm.role}
                        onChange={changement}
                    >
                        <option value="auditeur">Auditeur</option>
                        <option value="artiste">Artiste</option>
                    </select>
                </label>

                <label>
                    Mot de passe
                    <div className="ligne-mot-de-passe">
                        <input
                            name="mot_de_passe"
                            value={donneesForm.mot_de_passe}
                            onChange={changement}
                            type={afficherMotDePasse ? "text" : "password"}
                        />
                        <button
                            type="button"
                            onClick={() => setAfficherMotDePasse(!afficherMotDePasse)}
                            className="btn-show-password"
                        >
                            {afficherMotDePasse ? "Masquer" : "Afficher"}
                        </button>
                    </div>
                </label>

                <label>
                    Bio
                    <textarea
                        name="bio"
                        value={donneesForm.bio}
                        onChange={changement}
                    />
                </label>

                <button type="submit">Sauvegarder les changements</button>
            </form>

            {toast && (
                <div style={{ fontSize: "0.9rem", color: "white", marginTop: "10px" }}>
                    {toast}
                </div>
            )}
        </div>
    );
}
