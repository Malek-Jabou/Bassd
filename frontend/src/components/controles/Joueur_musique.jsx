import { useState, useRef, useEffect, use } from "react";
import Controles_vitesse from "./Controles_vitesse";
import Barre_progression from "./Barre_progression";
import Boutton_play_pause from "./Boutton_play_pause";
import BoutonBoucler from "./BoutonBoucler";
import "./Joueur_musique.css";

export default function Joueur_musique({listeEcoutee, indiceChansonJouee, onNextTrack}) {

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
    let prochain = null;

    if (typeBouclage === "liste") {
      prochain = (indexCourant + 1) % listeEcoutee.length;
    } else if (typeBouclage === "desactive" && indexCourant < listeEcoutee.length - 1) {
      prochain = indexCourant + 1;
    } else if (typeBouclage === "desactive") {
      setIsPlaying(false);
      setIndexCourant(0);
      audioRef.current.currentTime = 0;
      audioRef.current.src = listeEcoutee[0].chemin_fichier;
      return;
    } else if (typeBouclage === "musique") {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      return;
    }

    setIndexCourant(prochain);
    audioRef.current.currentTime = 0;
    audioRef.current.src = listeEcoutee[prochain].chemin_fichier;
    audioRef.current.play();

    if (onNextTrack) onNextTrack(listeEcoutee[prochain].id_musique, prochain);
  };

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
    <div className="conteneur-lecteur">

      <div className="conteneur-gauche-lecteur">
        <span>Détails chanson</span>
      </div>

      <div className="conteneur-centre-lecteur">

        <div className="haut-barre-progression">
          <Boutton_play_pause isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
          <BoutonBoucler typeBouclage={typeBouclage} changerModeBouclage={changerModeBouclage}/>
        </div>

        <div className="conteneur-barre-progression">
          <span>
            {audioRef.current && (!isNaN(audioRef.current.currentTime) ? Math.floor(audioRef.current.currentTime / 60).toString() + 
                ":" + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, "0") : "0:00")}
          </span>
          <Barre_progression progress={progress} onSeek={handleSeek} />
          <span>
            {audioRef.current && (!isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60).toString() + 
              ":" + Math.floor(audioRef.current.duration % 60).toString().padStart(2, "0") : "0:00")}
          </span>
        </div>
        

      </div>

      <div className="conteneur-droite-lecteur">

        <Controles_vitesse speed={speed} setSpeed={setSpeed} />

        <button
          type="button"
          style={{ backgroundColor: "#111", color: "#fff" }}
          onClick={() => window.location.href = "http://localhost:8000/musiques/telecharger/1"}
        >
          <i className="bi bi-download"></i>
        </button>

      </div>

      
      

      

      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={gererFinChanson}
      />
    </div>
  );
}
