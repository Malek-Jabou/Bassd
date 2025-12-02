import "./Adhesion.css";
import { useNavigate } from "react-router-dom";
import MenuNavigation from "../../components/MenuNavigation";
import Footer from "../../components/Footer";

export default function Adherer() {
    const navigate = useNavigate();

    function estFormulaireRempli() {
        const inputs = document.getElementsByTagName("input");
        for (let i = 0; i < inputs.length; i++) {
            if (inputs[i].value === null || inputs[i].value.trim() === "") {
                return false;
            }
        }
        return true;
    }

    function creerCompte(nomUtilisateur, email, motPasse, role) {
        fetch("http://localhost:8000/adherer/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                nom: nomUtilisateur,
                courriel: email,
                motDePasse: motPasse,
                role: role,
            }),
        })
            .then((resultat) => resultat.json())
            .then((donnee) => {
                const message = document.getElementById("conteneur-erreur");
                message.innerHTML = donnee["message"];
                if (donnee["ok"]) {
                    message.classList.remove("text-danger");
                    message.classList.add("text-success");
                    setTimeout(() => {
                        navigate("/authentification");
                    }, 2000);
                }
            })
            .catch(console.error);
    }

    function estEmailValide(email) {
        const pattern = /^[\w.-]+@([\w-]+\.)+[\w-]{2,}$/;
        return pattern.test(email);
    }

    function validerFormulaire(e) {
        e.preventDefault();
        const MESSAGE_ERREUR_CHAMPS_MANQUANT =
            "Veuillez remplir tous les champs";
        const MESSAGE_ERREUR_EMAIL_INVALIDE =
            "L'adresse courriel ne respecte pas le format attendu";
        const MESSAGE_ERREUR_MOT_PASSE_DIFFERENT =
            "Les mots de passe sont différents";
        const conteneurErreur = document.getElementById("conteneur-erreur");
        conteneurErreur.innerHTML = "";

        if (estFormulaireRempli()) {
            const email = document.getElementById("identifiant").value.trim();
            const nomUtilisateur = document
                .getElementById("nom-utilisateur")
                .value.trim();
            const motPasse = document.getElementById("mot-passe").value.trim();
            const motPasseConfirmation = document
                .getElementById("mot-passe-confirmation")
                .value.trim();
            const role = document.getElementById("role-utilisateur").value;

            if (!estEmailValide(email)) {
                conteneurErreur.innerHTML = MESSAGE_ERREUR_EMAIL_INVALIDE;
                return;
            }

            if (motPasse !== motPasseConfirmation) {
                conteneurErreur.innerHTML = MESSAGE_ERREUR_MOT_PASSE_DIFFERENT;
                return;
            }

            creerCompte(nomUtilisateur, email, motPasse, role);
        } else {
            conteneurErreur.innerHTML = MESSAGE_ERREUR_CHAMPS_MANQUANT;
            return;
        }
    }

    return (
        <>
            <MenuNavigation />

            <div className="adhesion-page">
                <form className="formulaire-adhesion">
                    <div className="formulaire-adhesion-width background-form rounded border border-dark d-flex flex-column gap-2">
                        <div className="fs-1 gris">
                            Créer un compte
                            <div className="fs-6 redirection-adhesion">
                                Vous avez déjà un compte ?{" "}
                                <a href="/authentification">Connectez-vous</a>
                            </div>
                        </div>

                        <div
                            id="conteneur-erreur"
                            className="fs-6 d-flex justify-content-center align-items-center text-danger conteneur-erreur"
                        ></div>

                        <div className="d-flex flex-column justify-content-center gap-3">
                            <div className="d-flex flex-column">
                                <label
                                    className="gris text-start"
                                    htmlFor="identifiant"
                                >
                                    Inscrivez votre adresse courriel
                                </label>
                                <input
                                    className="form-control rounded"
                                    type="text"
                                    id="identifiant"
                                />
                            </div>

                            <div className="d-flex flex-column">
                                <label
                                    className="gris text-start"
                                    htmlFor="nom-utilisateur"
                                >
                                    Inscrivez le nom d&apos;utilisateur souhait&eacute;
                                </label>
                                <input
                                    className="form-control rounded"
                                    type="text"
                                    id="nom-utilisateur"
                                />
                            </div>

                            <div className="d-flex flex-column">
                                <label
                                    className="gris text-start"
                                    htmlFor="mot-passe"
                                >
                                    Cr&eacute;er votre mot de passe
                                </label>
                                <input
                                    className="form-control rounded"
                                    type="password"
                                    id="mot-passe"
                                />
                            </div>

                            <div className="d-flex flex-column">
                                <label
                                    className="gris text-start"
                                    htmlFor="mot-passe-confirmation"
                                >
                                    Confirmer votre mot de passe
                                </label>
                                <input
                                    className="form-control rounded"
                                    type="password"
                                    id="mot-passe-confirmation"
                                />
                            </div>

                            <div className="d-flex flex-column">
                                <label
                                    className="gris text-start"
                                    htmlFor="role-utilisateur"
                                >
                                    Choisissez votre rôle
                                </label>
                                <select
                                    className="form-select rounded"
                                    id="role-utilisateur"
                                    defaultValue="auditeur"
                                >
                                    <option value="auditeur">Auditeur</option>
                                    <option value="artiste">Artiste</option>
                                </select>
                            </div>

                            <div className="element-formulaire transition-bouton">
                                <button
                                    onClick={validerFormulaire}
                                    className="bouton-connexion blanc rounded"
                                >
                                    Cr&eacute;er votre compte
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>

        </>
    );
}


