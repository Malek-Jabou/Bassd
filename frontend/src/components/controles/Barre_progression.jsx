import "./Barre_progression.css";

export default function Barre_progression({ progress, onSeek }) {
  return (
    <input
      type="range"
      className="custom-range-darkgrey"
      min="0"
      max="100"
      value={progress}
      onChange={(e) => onSeek(Number(e.target.value))}
      style={{ "--progress": `${progress}%` }}
    />
  );
}
