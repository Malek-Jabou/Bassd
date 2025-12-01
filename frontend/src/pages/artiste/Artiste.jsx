import "./Artiste.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import MenuNavigation from "../../components/MenuNavigation";
import useArtiste from "../../hooks/useArtiste";

import defaultArtistImage from "../../assets/ImageArtisteDefaut.png";
import defaultAlbumCover from "../../assets/ImagePlaylistDefaut.png";

export default function Artiste({ idArtiste, estProprietaire, utilisateurCourant }) {
    const { artiste, loading } = useArtiste(idArtiste);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nom: "",
        courriel: "",
        mot_de_passe: "",
        bio: "",
        theme: "dark",
    });

    const [erreur, setErreur] = useState("");
    const [toast, setToast] = useState("");

    function appliquerTheme(theme) {
        const body = document.body;
        if (theme === "light") {
            body.classList.add("theme-light");
            body.classList.remove("theme-dark");
        } else {
            body.classList.add("theme-dark");
            body.classList.remove("theme-light");
        }
    }

    useEffect(() => {
        if (estProprietaire && utilisateurCourant && artiste) {
            const theme = utilisateurCourant.theme || "dark";

            setFormData({
                nom: utilisateurCourant.nom_utilisateur || artiste.nom_utilisateur || "",
                courriel: utilisateurCourant.courriel || "",
                mot_de_passe: "",
                bio: utilisateurCourant.bio || artiste.biographie || "",
                theme: theme,
            });

            appliquerTheme(theme);
        }
    }, [estProprietaire, utilisateurCourant, artiste]);

    if (loading) return <div className="loading">Chargement...</div>;
    if (!artiste) return <div className="error">Artiste introuvable</div>;

    const { nom_utilisateur, biographie, pays, albums = [] } = artiste;

    const coverImage =
        albums.length > 0 && albums[0].chemin_image?.trim()
            ? albums[0].chemin_image
            : defaultArtistImage;

    const displayCountry =
        pays && pays.trim() !== "" ? pays : "Pays inconnu";

    const displayBio =
        biographie && biographie.trim() !== ""
            ? biographie
            : "Aucune biographie n’est disponible pour cet artiste.";

    const handleOpenAlbum = (album) => {
        const albumId =
            album.id_album ??
            album.id ??
            album.idAlbum ??
            album.identifiant;

        if (!albumId) {
            console.warn("Impossible d’ouvrir l’album, id manquant :", album);
            return;
        }

        navigate(`/album/${albumId}`);
    };

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setFormData(prev => ({ ...prev, [name]: value }));

        if (name === "theme") {
            appliquerTheme(value);
        }
    }

    function validerForm(data) {
        const errors = [];

        if (!data.nom.trim() || !data.courriel.trim()) {
            errors.push("Veuillez remplir au minimum le nom et le courriel.");
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (data.courriel && !regexEmail.test(data.courriel)) {
            errors.push("Format de courriel invalide.");
        }

        return errors;
    }

    async function handleSave(e) {
        e.preventDefault();
        setErreur("");
        const errors = validerForm(formData);
        if (errors.length > 0) {
            setErreur(errors.join(" "));
            return;
        }

        try {
            const res = await fetch("http://localhost:8000/modification_profil/", {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    nom: formData.nom,
                    courriel: formData.courriel,
                    mot_de_passe: formData.mot_de_passe,
                    bio: formData.bio,
                    theme: formData.theme,
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                setErreur(data.detail || data.message || "Erreur lors de la sauvegarde.");
                return;
            }

            setToast("Profil mis à jour avec succès !");
            setTimeout(() => setToast(""), 2000);
            setTimeout(() => navigate("/profil"), 1000);

        } catch (err) {
            console.error("Erreur modification profil artiste:", err);
            setErreur("Erreur interne du serveur.");
        }
    }

    return (
        <div className="artist-page">
            <MenuNavigation />

            <div className="container-fluid">
                <div className="artist-container container p-5 background-form rounded border border-dark">
                    <div className="artist-header d-flex flex-column flex-md-row align-items-center gap-4 mb-4">
                        <div className="artist-cover-wrapper">
                            <img
                                src={coverImage}
                                alt={`Illustration de ${nom_utilisateur}`}
                                className="artist-cover"
                                onError={(e) => {
                                    e.currentTarget.src = defaultArtistImage;
                                }}
                            />
                        </div>

                        <div className="artist-infos d-flex flex-column gap-2">
                            <span className="fs-6 violet">Artiste</span>

                            {estProprietaire ? (
                                <input
                                    type="text"
                                    name="nom"
                                    className="fs-2 gris artist-name artist-name-input"
                                    value={formData.nom}
                                    onChange={handleChange}
                                />
                            ) : (
                                <h1 className="fs-2 gris artist-name">{nom_utilisateur}</h1>
                            )}

                            <p className="artist-country violet">{displayCountry}</p>

                            {estProprietaire ? (
                                <textarea
                                    name="bio"
                                    className="artist-bio gris artist-bio-textarea"
                                    value={formData.bio}
                                    onChange={handleChange}
                                />
                            ) : (
                                <p className="artist-bio gris">{displayBio}</p>
                            )}

                            {estProprietaire && (
                                <form
                                    className="artist-edit-form d-flex flex-column gap-2 mt-3"
                                    onSubmit={handleSave}
                                >
                                    <div className="d-flex flex-column flex-md-row gap-3">
                                        <div className="flex-fill">
                                            <label className="form-label violet">
                                                Courriel
                                                <input
                                                    type="email"
                                                    name="courriel"
                                                    className="form-control"
                                                    value={formData.courriel}
                                                    onChange={handleChange}
                                                />
                                            </label>
                                        </div>

                                        <div>
                                            <label className="form-label violet">
                                                Thème
                                                <select
                                                    name="theme"
                                                    className="form-select"
                                                    value={formData.theme}
                                                    onChange={handleChange}
                                                >
                                                    <option value="light">Mode clair</option>
                                                    <option value="dark">Mode sombre</option>
                                                </select>
                                            </label>
                                        </div>
                                    </div>

                                    <div className="d-flex flex-column flex-md-row gap-3">
                                        <div className="flex-fill">
                                            <label className="form-label violet">
                                                Mot de passe
                                                <input
                                                    type="password"
                                                    name="mot_de_passe"
                                                    className="form-control"
                                                    value={formData.mot_de_passe}
                                                    onChange={handleChange}
                                                />
                                            </label>
                                        </div>
                                    </div>

                                    {erreur && (
                                        <p className="text-danger small mt-1">{erreur}</p>
                                    )}

                                    <button
                                        type="submit"
                                        className="btn btn-outline-light btn-sm align-self-start mt-2"
                                    >
                                        Sauvegarder les changements
                                    </button>
                                </form>
                            )}

                            {toast && (
                                <p className="text-success small mt-2">
                                    {toast}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="artist-section">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h2 className="fs-4 violet mb-0">Albums</h2>

                            {estProprietaire && (
                                <button
                                    type="button"
                                    className="btn btn-outline-light btn-sm d-flex align-items-center gap-2"
                                    onClick={() => {
                                        console.log("TODO: ouvrir un formulaire d’ajout d’album pour", idArtiste);
                                    }}
                                >
                                    <i className="bi bi-plus-circle"></i>
                                    <span>Ajouter un album</span>
                                </button>
                            )}
                        </div>

                        {albums.length === 0 ? (
                            <p className="gris">Cet artiste n’a pas encore d’album.</p>
                        ) : (
                            <div className="row g-3">
                                {albums.map((album) => {
                                    const albumCover = album.chemin_image?.trim()
                                        ? album.chemin_image
                                        : defaultAlbumCover;

                                    return (
                                        <div
                                            key={
                                                album.id_album ??
                                                album.id ??
                                                album.idAlbum ??
                                                album.identifiant
                                            }
                                            className="col-6 col-md-4 col-lg-3"
                                        >
                                            <div
                                                className="artist-album-card rounded p-2 h-100 artist-album-card--clickable"
                                                onClick={() => handleOpenAlbum(album)}
                                            >
                                                <img
                                                    src={albumCover}
                                                    alt={album.titre}
                                                    className="artist-album-cover rounded mb-2"
                                                    onError={(e) => {
                                                        e.currentTarget.src = defaultAlbumCover;
                                                    }}
                                                />
                                                <div className="d-flex flex-column">
                                                    <span className="album-title gris">
                                                        {album.titre}
                                                    </span>
                                                    <span className="album-meta violet">
                                                        {album.type} • {album.date_publication}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
