import "bootstrap-icons/font/bootstrap-icons.css";
import "./BoutonSuivantPrecedent.css";


export default function BoutonPrecedent({ onClick }) {
    return (
        <button
            onClick={onClick}
            className="btn bouton-musique"
        >
            <i className="bi bi-skip-backward-fill"></i>
        </button>
    );
}