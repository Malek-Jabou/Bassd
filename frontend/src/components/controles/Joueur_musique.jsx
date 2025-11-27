import { useState, useRef, useEffect, use } from "react";
import Controles_vitesse from "./Controles_vitesse";
import Barre_progression from "./Barre_progression";
import Boutton_play_pause from "./Boutton_play_pause";
import BoutonBoucler from "./BoutonBoucler";
import BoutonTelecharger from "./BoutonTelecharger";
import BoutonSuivant from "./BoutonSuivant";
import BoutonPrecedent from "./BoutonPrecendent";
import "./Joueur_musique.css";

export default function Joueur_musique({ listeEcoutee, indiceChansonJouee, onNextTrack }) {

  const ModesBouclage = ["desactive", "liste", "musique"];

  const [indexCourant, setIndexCourant] = useState(0);

  const [typeBouclage, setTypeBouclage] = useState(ModesBouclage[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef(null);

  const [toastMessage, setToastMessage] = useState(null);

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

  const handleDownload = async () => {
    if (!listeEcoutee || !listeEcoutee[indexCourant]) return;
    const track = listeEcoutee[indexCourant];

    try {
      const res = await fetch(`http://localhost:8000/musiques/telecharger/${track.id_musique}`);
      const data = await res.json();

      if (data.detail === "Erreur interne du serveur") {
        setToastMessage("⚠️ Une erreur est survenue lors du téléchargement !");
        setTimeout(() => setToastMessage(null), 3000);
        return;
      }

      const a = document.createElement("a");
      a.href = `http://localhost:8000/musiques/telecharger/${track.id_musique}`;
      a.download = track.titre + ".mp3";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

    } catch (e) {
      setToastMessage("⚠️ Impossible de télécharger le fichier. Veuillez réessayer.");
      setTimeout(() => setToastMessage(null), 5000);
      console.error(e);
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

      {/*
      <div>
        <button
          type="button"
          style={{ backgroundColor: "#111", color: "#fff" }}
          onClick={handleDownload}
        >
          <i className="bi bi-download"></i>
        </button>

        {toastMessage && (
          <div
            style={{
              position: "fixed",
              top: "100px",
              left: "50%",
              transform: "translateX(-50%)",
              backgroundColor: "#333",
              color: "#fff",
              padding: "12px 24px",
              borderRadius: "8px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
              zIndex: 1000,
              transition: "all 0.3s ease",
            }}
          >
            {toastMessage}
          </div>
        )}
      </div>
      */}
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
