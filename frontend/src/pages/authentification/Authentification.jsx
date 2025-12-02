import "./Authentification.css";
import { useNavigate } from "react-router-dom";
import MenuNavigation from "../../components/MenuNavigation";

export default function Authentifier() {
    const navigate = useNavigate();

    function sontChampsValides(courriel, motDePasse) {
        if (!courriel || !motDePasse) {
            return false;
        }

        const courrielTrim = courriel.value.trim();
        const motDePasseTrim = motDePasse.value.trim();

        if (!courrielTrim || !motDePasseTrim) {
            return false;
        }
        return true;
    }

    function traiterAuthentification(e) {
        e.preventDefault();
        const courriel = document.getElementById("identifiant");
        const motDePasse = document.getElementById("motdepasse");

        if (sontChampsValides(courriel, motDePasse)) {
            fetch("http://localhost:8000/authentifier", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    identifiant: courriel.value.trim(),
                    motdepasse: motDePasse.value.trim(),
                }),
            })
                .then((resultat) => resultat.json())
                .then((donnees) => {
                    const message = document.getElementById("conteneur-erreur");
                    message.innerHTML = donnees["detail"];

                    if (donnees["ok"]) {
                        setTimeout(() => {
                            navigate("/dashboard");
                            navigate(0);
                        }, 1000);
                    }
                })
                .catch(console.error);
        }
    }

    return (
        <>
            <MenuNavigation />

            <div className="auth-page">
                <form className="formulaire-authentification">
                    <div className="formulaire-auth-width background-form rounded border border-dark">
                        <div className="d-flex flex-column gap-2">
                            <div className="fs-1 gris">Se connecter</div>

                            <div
                                id="conteneur-erreur"
                                className="fs-6 d-flex justify-content-center align-items-center text-danger conteneur-erreur"
                            ></div>

                            <div className="d-flex flex-column justify-content-center gap-3">
                                <div className="d-flex flex-column">
                                    <label className="gris text-start" htmlFor="identifiant">
                                        Adresse courriel
                                    </label>
                                    <input
                                        className="form-control rounded"
                                        type="text"
                                        id="identifiant"
                                    />
                                </div>

                                <div className="d-flex flex-column">
                                    <label className="gris text-start" htmlFor="motdepasse">
                                        Mot de passe
                                    </label>
                                    <input
                                        className="form-control rounded"
                                        type="password"
                                        id="motdepasse"
                                    />
                                </div>

                                <div className="mt-2">
                                    <button
                                        className="bouton-connexion blanc rounded"
                                        onClick={traiterAuthentification}
                                    >
                                        Se connecter
                                    </button>
                                </div>

                                <div className="fs-6 text-center mt-2">
                                    Pas de compte ?{" "}
                                    <a className="gris" href="/adhesion">
                                        Inscrivez-vous
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}
