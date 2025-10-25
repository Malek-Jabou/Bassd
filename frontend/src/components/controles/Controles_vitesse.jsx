import "./Controles_vitesse.css";

export default function Controles_vitesse({ speed, setSpeed }) {
  const speeds = [1, 2, 0.5]; // ordre circulaire

  const handleClick = () => {
    const currentIndex = speeds.indexOf(speed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    setSpeed(speeds[nextIndex]);
  };

  return (
    <button className="speed-btn-dark" onClick={handleClick}>
      {speed === 1 ? "1x" : speed === 2 ? "2x" : "0.5x"}
    </button>
  );
}


