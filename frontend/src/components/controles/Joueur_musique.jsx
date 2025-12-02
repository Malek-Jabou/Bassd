import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Controles_vitesse from "./Controles_vitesse";
import Barre_progression from "./Barre_progression";
import Boutton_play_pause from "./Boutton_play_pause";
import BoutonBoucler from "./BoutonBoucler";
import BoutonSuivant from "./BoutonSuivant";
import BoutonPrecedent from "./BoutonPrecendent";
import BoutonShuffle from "./BoutonShuffle";
import "./Joueur_musique.css";

export default function Joueur_musique({ 
  listeEcoutee, 
  setQueue, 
  queueComplete,  
  indiceChansonJouee, 
  onNextTrack,
  onPrevTrack, 
  isShuffled,
  handleShuffle,
  isPlaying,
  setIsPlaying
}) {

  const ModesBouclage = ["desactive", "liste", "musique"];

  const [indexCourant, setIndexCourant] = useState(0);

  const [typeBouclage, setTypeBouclage] = useState(ModesBouclage[0]);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    if (listeEcoutee && listeEcoutee.length > 0 && indiceChansonJouee != null) {
      const safeIndex = Math.min(indiceChansonJouee, listeEcoutee.length - 1);
      setIndexCourant(safeIndex);

      if (audioRef.current) {
        audioRef.current.src = listeEcoutee[safeIndex].chemin_fichier;
        audioRef.current.play();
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

  const buildLoopQueueFromComplete = (trackId) => {
    if (!queueComplete || queueComplete.length === 0) return [];

    const full = [...queueComplete];
    const idx = full.findIndex(m => m.id_musique === trackId);

    if (idx === -1) return full;

    return [...full.slice(idx), ...full.slice(0, idx)];
  };

  const changerModeBouclage = () => {
   const currentModeIndex = ModesBouclage.indexOf(typeBouclage);
   const newMode = ModesBouclage[(currentModeIndex + 1) % ModesBouclage.length];

   const currentTrack = listeEcoutee?.[0] ?? null;

   setTypeBouclage(newMode);

   if (newMode === "liste") {
     if (!currentTrack) return;

     const newQueue = buildLoopQueueFromComplete(currentTrack.id_musique);
     setQueue(newQueue);


     const currentTime = audioRef.current?.currentTime ?? 0;
     audioRef.current.src = newQueue[0].chemin_fichier;
     audioRef.current.currentTime = currentTime;

     if (isPlaying) audioRef.current.play();
   }
  };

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

  const applyQueueTransition = (action) => {
    if (!listeEcoutee || listeEcoutee.length === 0) return;

    let newQueue = [...listeEcoutee];

    switch (typeBouclage) {

      case "musique":
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        return;

      case "liste":
        if (action === "next" || action === "fin") {
              const first = newQueue.shift();
              newQueue.push(first);
          } else if (action === "prev") {
              const last = newQueue.pop();
              newQueue.unshift(last);
          }
          break;

      case "desactive":
          if (action === "next" || action === "fin") {
              newQueue.shift();
          } else if (action === "prev") {
              return; //dans cette implementation, on ne peut pas reculer si le bouclage est désactivé
          }
          if (newQueue.length === 0) {
              setIsPlaying(false);
              return;
          }
          break;
    }

    setQueue(newQueue);

    audioRef.current.src = newQueue[0].chemin_fichier;
    audioRef.current.play();

    if (onNextTrack && (action === "next" || action === "fin")) {
        onNextTrack(newQueue[0].id_musique, 0);
    } else if (onPrevTrack && action === "prev") {
        onPrevTrack(newQueue[0].id_musique, 0);
    }
  };

  const handleNext = () => applyQueueTransition("next");
  const handlePrev = () => applyQueueTransition("prev");
  const gererFinChanson = () => applyQueueTransition("fin");

  return (
    <div className="conteneur-lecteur">
      <div className="conteneur-gauche-lecteur">
        {listeEcoutee && listeEcoutee.length > 0 ? (

          <>
            <Link to={`/album/${listeEcoutee[indexCourant].id_album}`}>
              <img className="image-musique" src={listeEcoutee[indexCourant].chemin_image} alt={listeEcoutee[indexCourant].titre} />
            </Link>            
          
            <div className="conteneur-titre-artiste titre-lecteur">
              <span className="titre-musique">{listeEcoutee[indexCourant].titre}</span>
              <Link className="nom-artiste" to={`/artiste/${listeEcoutee[indexCourant].id_artiste}`}>
                {listeEcoutee[indexCourant].nom_artiste}
              </Link>
            </div>
          </>

        ) : (
          <span className="titre-musique">Aucune musique</span>
        )}
      </div>

      <div className="conteneur-centre-lecteur">

         <div className="conteneur-barre-progression">
          <span>
            {audioRef.current && (!isNaN(audioRef.current.currentTime) ? Math.floor(audioRef.current.currentTime / 60).toString() +
              ":" + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, "0") : "0:00")}
          </span>
          <Barre_progression progress={progress} onSeek={handleSeek} />
          <span>
            {((listeEcoutee && listeEcoutee[indexCourant]) ? Math.floor(listeEcoutee[indexCourant].duree / 60).toString() +
              ":" + Math.floor(listeEcoutee[indexCourant].duree % 60).toString().padStart(2, "0") : "0:00")}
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

      </div>

      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={gererFinChanson}
      />
    </div>
  );
}
