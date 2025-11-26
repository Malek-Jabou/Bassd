import "./BoutonSuivantPrecedent.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function BoutonSuivant({ onClick }) {
    return (
        <button
            onClick={onClick}
            className="btn bouton-musique"
        >
            <i className="bi bi-skip-forward-fill"></i>
        </button>
    );
}