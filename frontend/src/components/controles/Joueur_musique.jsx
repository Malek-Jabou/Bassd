import { useState, useRef, useEffect, use } from "react";
import Controles_vitesse from "./Controles_vitesse";
import Barre_progression from "./Barre_progression";
import Boutton_play_pause from "./Boutton_play_pause";
import BoutonBoucler from "./BoutonBoucler";
import "./Joueur_musique.css";

export default function Joueur_musique({listeEcoutee, indiceChansonJouee}) {

  const ModesBouclage = ["desactive", "liste", "musique"];

  const [indexCourant, setIndexCourant] = useState(0);

  const [typeBouclage, setTypeBouclage] = useState(ModesBouclage[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef(null);


  useEffect(() => {
    if (listeEcoutee && listeEcoutee.length > 0 && indiceChansonJouee != null) {
    const safeIndex = Math.min(indiceChansonJouee, listeEcoutee.length - 1);
    setIndexCourant(safeIndex);

    if (audioRef.current) {
      audioRef.current.src = listeEcoutee[safeIndex].chemin_fichier;
    }
  }
}, [listeEcoutee, indiceChansonJouee]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.playbackRate = speed;
    if (isPlaying) {
      audioRef.current.play();
    } 
    else audioRef.current.pause();
  }, [isPlaying, speed]);


  const gererFinChanson = () => {
    if (typeBouclage === "liste") {
      const prochain = (indexCourant + 1) % listeEcoutee.length;
      setIndexCourant(prochain);
      audioRef.current.currentTime = 0;
      audioRef.current.src = listeEcoutee[prochain].chemin_fichier;
      audioRef.current.play();

    } else if (typeBouclage === "desactive" && indexCourant < listeEcoutee.length - 1) {
      const prochain = indexCourant + 1;
      setIndexCourant(prochain);
      audioRef.current.currentTime = 0;
      audioRef.current.src = listeEcoutee[prochain].chemin_fichier;
      audioRef.current.play();

    } else if (typeBouclage === "desactive") {
      setIsPlaying(false);
      audioRef.current.currentTime = 0;
      setIndexCourant(0);
      audioRef.current.src = listeEcoutee[0].chemin_fichier;
      
    } else {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  }

  const changerModeBouclage = () => {
    let indexMode = ModesBouclage.indexOf(typeBouclage);
    setTypeBouclage(ModesBouclage[(indexMode + 1) % ModesBouclage.length]);
  }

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
      <BoutonBoucler typeBouclage={typeBouclage} changerModeBouclage={changerModeBouclage}/>

      <button
        type="button"
        style={{ backgroundColor: "#111", color: "#fff" }}
        onClick={() => window.location.href = "http://localhost:8000/musiques/telecharger/1"}
      >
        <i className="bi bi-download"></i>
      </button>

      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={gererFinChanson}
      />
    </div>
  );
}
