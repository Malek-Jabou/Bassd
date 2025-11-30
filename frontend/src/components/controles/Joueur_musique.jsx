import { useState, useRef, useEffect } from "react";
import Controles_vitesse from "./Controles_vitesse";
import Barre_progression from "./Barre_progression";
import Boutton_play_pause from "./Boutton_play_pause";
import BoutonBoucler from "./BoutonBoucler";
import BoutonTelecharger from "./BoutonTelecharger";
import BoutonSuivant from "./BoutonSuivant";
import BoutonPrecedent from "./BoutonPrecendent";
import BoutonShuffle from "./BoutonShuffle";
import "./Joueur_musique.css";

export default function Joueur_musique({ listeEcoutee, indiceChansonJouee, onNextTrack, onPrevTrack, isShuffled, handleShuffle }) {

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

  const handleNext = () => {
    let suivant = null;

    // différents cas de type de boucle
    if (typeBouclage === "liste") {
        suivant = (indexCourant + 1) % listeEcoutee.length;
    } else if (typeBouclage === "desactive" && indexCourant < listeEcoutee.length - 1) {
        suivant = indexCourant + 1;
    } else if (typeBouclage === "desactive") {
        return;
    } else if (typeBouclage === "musique") {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        return;
    }

    // si il y a un suivant on passe au suivant
    if (suivant !== null) {
        setIndexCourant(suivant);
        audioRef.current.src = listeEcoutee[suivant].chemin_fichier;
        audioRef.current.play();
    }
};


 const handlePrev = () => {
    let precedent = null;

    // different cas de type de boucle
    if (typeBouclage === "liste") {
        precedent = (indexCourant - 1 + listeEcoutee.length) % listeEcoutee.length;
    } else if (typeBouclage === "desactive" && indexCourant > 0) {
        precedent = indexCourant - 1;
    } else if (typeBouclage === "desactive") {
        return;
    } else if (typeBouclage === "musique") {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        return;
    }

    // si il ya un précédent on passe au précédent
    if (precedent !== null) {
        setIndexCourant(precedent);
        audioRef.current.src = listeEcoutee[precedent].chemin_fichier;
        audioRef.current.play();
    }
};

  return (
    <div className="conteneur-lecteur">
      <div className="conteneur-gauche-lecteur">
        <span>Détails chanson</span>
      </div>

      <div className="conteneur-centre-lecteur">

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


        <div className="haut-barre-progression">
          <BoutonShuffle isShuffled={isShuffled} handleShuffle={handleShuffle}/>
          <BoutonPrecedent onClick={handlePrev} />
          <Boutton_play_pause isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
          <BoutonSuivant onClick={handleNext} />
          <BoutonBoucler typeBouclage={typeBouclage} changerModeBouclage={changerModeBouclage} />
        </div>

       

      </div>

      <div className="conteneur-droite-lecteur">

        <Controles_vitesse speed={speed} setSpeed={setSpeed} />
        <BoutonTelecharger id_musique={1}></BoutonTelecharger>

      </div>

      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={gererFinChanson}
      />
    </div>
  );
}
