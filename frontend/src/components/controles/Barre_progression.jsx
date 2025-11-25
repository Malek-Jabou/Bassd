import "./Barre_progression.css";

export default function Barre_progression({ progress, onSeek }) {
  return (
    <div className="barre-progression">
      <div className="progression"
        onChange={(e) => onSeek(Number(e.target.value))}
        style={{ "width": `${progress}%` }}
      >
      </div>
    </div>
  );
}
