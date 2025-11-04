import './Accueil.css';
import Menu_navigation from '../../components/controles/Menu_navigation';
import Footer from '../../components/controles/Footer';

export default function Accueil() {
    return (
        <div className="accueil-shell">
            <div className="accueil-page">
                <div className="hero-wrapper">
                    <Menu_navigation />

                    <section className="hero-lemma">
                        <span className="hero-badge">Bass’d — lecteur musical</span>

                        <div className="hero-heading">
                            <h1>Bienvenue sur Bass’d</h1>
                            <p>Ta musique, tes moods, partout.</p>
                        </div>

                        <div className="hero-block hero-left hero-1">
                            <span className="hero-num">{`{ 01 }`}</span>
                            <h2 className="hero-title">Découverte intelligente</h2>
                            <p className="hero-text">
                                Bass’d analyse ce que tu écoutes pour te proposer ce que tu aimeras vraiment : artistes
                                similaires, sorties du moment, playlists selon l’heure ou l’activité. Plus tu écoutes, plus
                                les recommandations deviennent personnelles.
                            </p>
                        </div>

                        <div className="hero-block hero-right hero-2">
                            <span className="hero-num">{`{ 02 }`}</span>
                            <h2 className="hero-title">Playlists & sessions</h2>
                            <p className="hero-text">
                                Crée tes playlists en 2 clics, duplique celles des autres, lance une session partagée et laisse
                                tes amis ajouter des titres en direct. Parfait pour les soirées, le gym ou juste pour partager
                                tes découvertes.
                            </p>
                        </div>

                        <div className="hero-block hero-left hero-3">
                            <span className="hero-num">{`{ 03 }`}</span>
                            <h2 className="hero-title">Bibliothèque unifiée</h2>
                            <p className="hero-text">
                                Morceaux likés, albums enregistrés, podcasts suivis : tout est rangé au même endroit et
                                synchronisé. Tu reprends où tu t’étais arrêté, sur n’importe quel appareil.
                            </p>
                        </div>
                    </section>
                </div>

                {/* SECTION ARTISTES + NOUVEAUTÉS */}
                <section>
                    <div className="hero-artists">
                        <h2>Top artistes de la semaine</h2>

                        <div className="artists-grid">
                            <div className="artist-card">
                                <div className="artist-image">
                                    <img src="/artist1.jpg" alt="Artist 1" />
                                </div>
                                <div className="artist-name">The Weeknd</div>
                                <div className="artist-genre">R&B / Pop</div>
                            </div>

                            <div className="artist-card">
                                <div className="artist-image">
                                    <img src="/artist2.jpg" alt="Artist 2" />
                                </div>
                                <div className="artist-name">Billie Eilish</div>
                                <div className="artist-genre">Alternative</div>
                            </div>

                            <div className="artist-card">
                                <div className="artist-image">
                                    <img src="/artist3.jpg" alt="Artist 3" />
                                </div>
                                <div className="artist-name">Drake</div>
                                <div className="artist-genre">Hip-Hop</div>
                            </div>

                            <div className="artist-card">
                                <div className="artist-image">
                                    <img src="/artist4.jpg" alt="Artist 4" />
                                </div>
                                <div className="artist-name">Taylor Swift</div>
                                <div className="artist-genre">Pop</div>
                            </div>

                            <div className="artist-card">
                                <div className="artist-image">
                                    <img src="/artist5.jpg" alt="Artist 5" />
                                </div>
                                <div className="artist-name">Bad Bunny</div>
                                <div className="artist-genre">Reggaeton</div>
                            </div>
                        </div>

                        {/* Nouveautés INSIDE artists */}
                        <div className="artists-news">
                            <div className="artists-news-header">
                                <h3>Nouveautés</h3>
                                <p>Les derniers titres ajoutés sur Bass’d.</p>
                            </div>

                            <div className="artists-news-grid">
                                <article className="track-card">
                                    <div className="track-cover">
                                        <img src="/covers/track1.jpg" alt="Couverture titre 1" />
                                    </div>
                                    <div className="track-meta">
                                        <h4>Night Drive</h4>
                                        <p className="artist">Luna Wave</p>
                                        <p className="date">Ajouté il y a 2h</p>
                                    </div>
                                    <button className="track-play" aria-label="Lire Night Drive">▶</button>
                                </article>

                                <article className="track-card">
                                    <div className="track-cover">
                                        <img src="/covers/track2.jpg" alt="Couverture titre 2" />
                                    </div>
                                    <div className="track-meta">
                                        <h4>City Lights</h4>
                                        <p className="artist">Nova</p>
                                        <p className="date">Ajouté aujourd’hui</p>
                                    </div>
                                    <button className="track-play" aria-label="Lire City Lights">▶</button>
                                </article>

                                <article className="track-card">
                                    <div className="track-cover">
                                        <img src="/covers/track3.jpg" alt="Couverture titre 3" />
                                    </div>
                                    <div className="track-meta">
                                        <h4>Deep Focus</h4>
                                        <p className="artist">Echo</p>
                                        <p className="date">Ajouté hier</p>
                                    </div>
                                    <button className="track-play" aria-label="Lire Deep Focus">▶</button>
                                </article>

                                <article className="track-card">
                                    <div className="track-cover">
                                        <img src="/covers/track4.jpg" alt="Couverture titre 4" />
                                    </div>
                                    <div className="track-meta">
                                        <h4>Late Night</h4>
                                        <p className="artist">Sema</p>
                                        <p className="date">Ajouté il y a 2j</p>
                                    </div>
                                    <button className="track-play" aria-label="Lire Late Night">▶</button>
                                </article>
                            </div>
                        </div>
                    </div>
                </section>

                <Footer />
            </div>
        </div>
    );
}
