import "./Boutton_play_pause.css";
import Jouer from "../../assets/jouer.svg?react";
import Pause from "../../assets/pause.svg?react";

export default function Boutton_play_pause({ isPlaying, setIsPlaying }) {
  return (
    <button
      type="button"
      className="wrapper-bouton-lecture"
      onClick={() => setIsPlaying((p) => !p)}
    >
      {isPlaying ? <Pause className="bouton-lecture"/> : <Jouer className="bouton-lecture"/>}
    </button>
  );
}
