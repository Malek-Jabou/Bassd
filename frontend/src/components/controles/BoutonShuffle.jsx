import "./BoutonShuffle.css";

export default function BoutonBoucler({isShuffled, handleShuffle}) {

    return (
        <button 
            onClick={handleShuffle}
            className={`btn bouton-shuffle ${isShuffled ? "bouton-shuffle-active" : ""}`}
        >

            <i className="bi bi-shuffle"></i>

        </button>
    );
}