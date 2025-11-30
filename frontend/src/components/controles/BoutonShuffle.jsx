import "./BoutonShuffle.css";

export default function BoutonBoucler({isShuffled, handleShuffle}) {

    return (
        <button 
            onClick={handleShuffle}
            className={`btn bouton-shuffle ${isShuffled ? "bouton-shuffle-active" : ""}`}
        >

            <i class="bi bi-shuffle"></i>

        </button>
    );
}