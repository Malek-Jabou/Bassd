import "./Boutton_play_pause.css";

export default function Boutton_play_pause({ isPlaying, setIsPlaying }) {
  return (
    <button
      type="button"
      className="play-pause-btn-dark"
      onClick={() => setIsPlaying((p) => !p)}
    >
      <i className={isPlaying ? "bi bi-pause-fill" : "bi bi-play-fill"}></i>
    </button>
  );
}
