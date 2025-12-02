import React, { useState, useEffect } from "react";
import "./Paroles.css";

export default function Paroles({ trackId }) {
    const [visible, setVisible] = useState(false); // <-- added
    const [lyrics, setLyrics] = useState("Paroles non disponible.");
    const [title, setTitle] = useState("Pas de chanson");
    const [loading, setLoading] = useState(false);

    function openLyrics() {
        setVisible(true);
    }

    function closeLyrics() {
        setVisible(false);
    }

    function toggleLyrics() {
        setVisible(v => !v);
    }

    useEffect(() => {
        if (!trackId) {
            setLyrics("Paroles non disponible.");
            setTitle("Pas de chanson");
            return;
        }

        const fetchLyrics = async () => {
            setLoading(true);
            try {
                const response = await fetch(`http://localhost:8000/parole/${trackId}`);
                const data = await response.json();

                setLyrics(data.lyrics || "Paroles non disponible.");
                setTitle(data.titre || "Pas de chanson");
            } catch (e) {
                console.error(e);
                setLyrics("Paroles non disponible.");
                setTitle("Pas de chanson");
            } finally {
                setLoading(false);
            }
        };

        fetchLyrics();
    }, [trackId]);

    return (
        <div className="lyrics-panel-container">
            {/* gros rectangle qui bouge */}
            <div className={`lyrics-panel ${visible ? "visible" : ""}`}>
                <h2>{title}</h2>

                <div className="lyrics-content">

                    <p className="lyrics-content">{lyrics}</p>
                </div>
            </div>

            {/* excroissance qui tire sur le gros rectangle */}
            <div className="lyrics-tab" onClick={toggleLyrics}>
                Paroles
            </div>
        </div>
    );
}
