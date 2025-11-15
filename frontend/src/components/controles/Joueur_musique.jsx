import { useState, useRef, useEffect } from "react";
import Controles_vitesse from "./Controles_vitesse";
import Barre_progression from "./Barre_progression";
import Boutton_play_pause from "./Boutton_play_pause";
import BoutonBoucler from "./BoutonBoucler";
import "./Joueur_musique.css";

export default function Joueur_musique() {

  const ModesBouclage = ["desactive", "liste", "musique"];

  const [listeLecture, setListeLecture] = useState([]);
  const [indexCourant, setIndexCourant] = useState(0);

  const [typeBouclage, setTypeBouclage] = useState(ModesBouclage[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    async function chargerListe() {
      try {
        const response = await fetch("http://localhost:8000/liste/exemple/");
        if (!response.ok) return;
        const data = await response.json();
        console.log(data);
        if (data.ok && data.liste.liste_en_cours.length > 0) {
          setListeLecture(data.liste.liste_en_cours);
          setIndexCourant(data.liste.index_courant);
        }
      } catch (err) {
        console.error("Erreur fetch :", err);
      }
    }

    chargerListe();
  }, []);

  useEffect(() => {
    if (audioRef.current && listeLecture.length > 0) {
      audioRef.current.src = listeLecture[indexCourant].chemin_fichier;
      audioRef.current.play();
    }
  }, [listeLecture, indexCourant]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.playbackRate = speed;
    if (isPlaying) audioRef.current.play();
    else audioRef.current.pause();
  }, [isPlaying, speed]);


  const gererFinChanson = () => {
    if (typeBouclage === "liste") {
      setIndexCourant(precedent => (precedent + 1) % listeLecture.length);

    } else if (typeBouclage === "desactive" && indexCourant < listeLecture.length - 1) {
      setIndexCourant(precedent => precedent + 1);

    } else if (typeBouclage === "desactive") {
      setIsPlaying(false);
      audioRef.current.currentTime = 0;
      setIndexCourant(0);
      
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
        onClick={() => window.location.href = "http://localhost:8000/musiques/telecharger/1"}
        style={{ margin: "10px" }}>
        Télécharger
      </button>

      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={gererFinChanson}
      />
    </div>
  );
}
