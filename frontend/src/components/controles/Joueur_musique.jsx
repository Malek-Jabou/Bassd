import { useState, useRef, useEffect } from "react";
import Controles_vitesse from "./Controles_vitesse";
import Barre_progression from "./Barre_progression";
import Boutton_play_pause from "./Boutton_play_pause";
import "./Joueur_musique.css";

export default function Joueur_musique() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.playbackRate = speed;
    if (isPlaying) audioRef.current.play();
    else audioRef.current.pause();
  }, [isPlaying, speed]);

  // Update slider as song plays
  const handleTimeUpdate = () => {
    const current = audioRef.current.currentTime;
    const total = audioRef.current.duration || 1;
    setProgress((current / total) * 100);
  };

  // When user drags slider
  const handleSeek = (value) => {
    if (audioRef.current) {
      audioRef.current.currentTime = (audioRef.current.duration * value) / 100;
      setProgress(value);
    }
  };

  return (
    <div className="player-container">
      <Controles_vitesse speed={speed} setSpeed={setSpeed} />
      <Barre_progression progress={progress} onSeek={handleSeek} />
      <Boutton_play_pause isPlaying={isPlaying} setIsPlaying={setIsPlaying} />

      <button
        onClick={() => window.location.href = "http://localhost:8000/musiques/telecharger/1"}
        style={{ margin: "10px" }}>
        Télécharger
      </button>

      <audio
        ref={audioRef}
        src="/music/test.mp3" // remplacer avec nos fichiers avec une fonction
        onTimeUpdate={handleTimeUpdate}
      />
    </div>
  );
}
