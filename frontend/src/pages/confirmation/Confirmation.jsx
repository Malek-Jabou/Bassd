import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";


export default function ConfirmerCompte() {

  const navigate = useNavigate();
  const location = useLocation();
 
  const params = new URLSearchParams(location.search);
  const token = params.get("token");

  useEffect(() => {
    const message = document.getElementById("message-confirmation");
    if (token) {
      fetch(`http://localhost:8000/adherer/activer/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: token
        }),
      })
      .then(resultat => resultat.json())
      .then(donnees => {
        if (donnees.ok) {
          message.innerHTML = "Votre compte a bien été activé !";
          message.classList.add("text-success");
          setTimeout(() => navigate("/authentification"), 3000);
        } else {
          message.innerHTML = donnees.message;
          message.classList.add("text-danger");
        }
      })
      .catch(err => {
        console.error(err);
        message.innerHTML = "Erreur lors de confirmation de votre compte, veuillez réessayer plus tard.";
        message.classList.add("text-danger");
      });
    } else {
      navigate("/authentification")
    }
  }, [token, navigate]);

  return (
    <>
      <form>
        <div className="container-fluid">
          <div className="formulaire-width container p-5 background-form rounded border border-dark d-flex flex-column gap-2">
            <p className="fs-3" id="message-confirmation"></p>
          </div>
        </div>
      </form>
    </>
  );
}

