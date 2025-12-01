import './ModifierProfil.css';
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

export default function ModifierProfil() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [toast, setToast] = useState("");

    const [donneesForm, setDonneesForm] = useState({
        nom: "",
        courriel: "",
        mot_de_passe: "",
        bio: "",
        role: "auditeur",
        theme: "sombre",
    });

    const [erreurs, setErreurs] = useState({
        courriel: "",
        general: ""
    });

    const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);

    function appliquerTheme(theme) {
        const body = document.body;
        if (theme === "clair") {
            body.classList.add("theme-clair");
            body.classList.remove("theme-sombre");
        } else {
            body.classList.add("theme-sombre");
            body.classList.remove("theme-clair");
        }
    }

    useEffect(() => {
        fetch("http://localhost:8000/utilisateur_courant/", {
            credentials: "include"
        })
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then(data => {
                const theme = data.theme || "sombre";

                setDonneesForm({
                    nom: data.nom_utilisateur || "",
                    courriel: data.courriel || "",
                    mot_de_passe: "",
                    bio: data.bio || "",
                    role: data.role || "auditeur",
                    theme: theme,
                });

                appliquerTheme(theme);
            })
            .catch(err => {
                console.error("Récupération Kaput:", err);
            });
    }, []);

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

        if (name === "theme") {
            appliquerTheme(value);
        }
    }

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

    async function envoyerDonnee(donneesForm) {
        try {
            const resultat = await fetch(`http://localhost:8000/modification_profil/`, {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nom: donneesForm.nom,
                    courriel: donneesForm.courriel,
                    mot_de_passe: donneesForm.mot_de_passe,
                    bio: donneesForm.bio,
                    // role ignoré côté backend maintenant
                    theme: donneesForm.theme,   // 👈 on envoie clair / sombre
                })
            });

            const data = await resultat.json();

            if (resultat.ok) {
                return { ok: true, message: data.message || "Succès des modifications." };
            } else {
                return { ok: false, message: data.detail || data.message || "Erreur lors de la modification." };
            }

        } catch (err) {
            console.error("Serveur kaput:", err);
            return { ok: false, message: err.message };
        }
    }

    async function soumission(e) {
        e.preventDefault();

        const { aErreur, errors } = validerForm(donneesForm);
        setErreurs(errors);

        if (aErreur) return;

        const resultat = await envoyerDonnee(donneesForm);

        console.log("Réponse API:", resultat);
        console.log("Données envoyées:", donneesForm);

        if (resultat.ok) {
            setToast("Modifications complétées avec succès!");

            queryClient.invalidateQueries(["profil_utilisateur"]);

            setTimeout(() => setToast(""), 2000);
            setTimeout(() => navigate("/Profil"), 1000);
        } else {
            setErreurs(prev => ({ ...prev, general: resultat.message }));
        }
    }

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
                    <input
                        type="text"
                        value={donneesForm.role}
                        disabled
                    />
                </label>

                <label>
                    Thème
                    <select
                        name="theme"
                        value={donneesForm.theme}
                        onChange={changement}
                    >
                        <option value="clair">Mode clair</option>
                        <option value="sombre">Mode sombre</option>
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
