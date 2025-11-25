import "./Barre_progression.css";

export default function Barre_progression({ progress, onSeek }) {
  return (
    
    <div className="wrapper-barre-progression">
      <div className="progression" style={{ "width": `${progress}%` }}></div>

      <div className="barre-complete"></div>

      <input 
        type="range" 
        className="manipulateur-progres"
        min="0"
        max="100"
        step="0.2"
        onChange={(e) => onSeek(Number(e.target.value))}
        value={progress}
      />
    </div>
  );
}
