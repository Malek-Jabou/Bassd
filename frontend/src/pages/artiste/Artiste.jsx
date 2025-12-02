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
        pays: "",
        theme: "sombre",
    });

    const [erreur, setErreur] = useState("");
    const [toast, setToast] = useState("");

    function appliquerTheme(theme) {
        const body = document.body;

        const isLight = theme === "clair" || theme === "light";

        if (isLight) {
            body.classList.add("theme-light");
            body.classList.remove("theme-dark");
        } else {
            body.classList.add("theme-dark");
            body.classList.remove("theme-light");
        }
    }

    useEffect(() => {
        if (!estProprietaire || !artiste || !utilisateurCourant) return;

        const rawTheme = (utilisateurCourant.theme || "sombre").toLowerCase();
        const themeNormalise =
            rawTheme === "clair" || rawTheme === "sombre" ? rawTheme : "sombre";

        setFormData({
            nom: utilisateurCourant.nom_utilisateur || artiste.nom_utilisateur || "",
            courriel: utilisateurCourant.courriel || "",
            mot_de_passe: "",
            bio: utilisateurCourant.bio || artiste.biographie || "",
            pays: utilisateurCourant.pays || artiste.pays || "",
            theme: themeNormalise,
        });

        appliquerTheme(themeNormalise);
    }, [estProprietaire, utilisateurCourant, artiste]);

    if (loading) return <div className="loading">Chargement...</div>;
    if (!artiste) return <div className="error">Artiste introuvable</div>;

    const { nom_utilisateur, biographie, pays, albums = [] } = artiste;

    const coverImage =
        albums.length > 0 && albums[0].chemin_image?.trim()
            ? albums[0].chemin_image
            : defaultArtistImage;

    const displayCountry = estProprietaire
        ? (formData.pays && formData.pays.trim() !== "" ? formData.pays : "Pays inconnu")
        : (pays && pays.trim() !== "" ? pays : "Pays inconnu");

    const displayBio = estProprietaire
        ? (formData.bio && formData.bio.trim() !== ""
            ? formData.bio
            : "Aucune biographie n’est disponible pour cet artiste.")
        : (biographie && biographie.trim() !== ""
            ? biographie
            : "Aucune biographie n’est disponible pour cet artiste.");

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

    const handleAddAlbum = () => {
        navigate("/album/nouveau");
    };

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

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
            errors.push("Format d'email invalide.");
        }

        if (data.theme && !["clair", "sombre"].includes(data.theme)) {
            errors.push("Thème invalide.");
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
                    pays: formData.pays,
                    theme: formData.theme,
                }),
            });

            const data = await res.json();

            if (!res.ok || data.ok === false) {
                setErreur(data.detail || data.message || "Erreur lors de la sauvegarde.");
                return;
            }

            setToast("Profil mis à jour avec succès !");
            setTimeout(() => setToast(""), 2000);
            setTimeout(() => navigate("/profil"), 1000);
        } catch (err) {
            console.error("Erreur modification profil artiste :", err);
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
                                    className="artist-name-input artist-input"
                                    value={formData.nom}
                                    onChange={handleChange}
                                    placeholder="Nom d'artiste"
                                />
                            ) : (
                                <h1 className="artist-name gris">{nom_utilisateur}</h1>
                            )}

                            {estProprietaire ? (
                                <div className="d-flex flex-column">
                                    <label className="form-label violet mb-1">Pays</label>
                                    <input
                                        type="text"
                                        name="pays"
                                        className="artist-input"
                                        value={formData.pays}
                                        onChange={handleChange}
                                        placeholder="Indiquez votre pays"
                                    />
                                </div>
                            ) : (
                                <p className="artist-country violet">{displayCountry}</p>
                            )}
                            {estProprietaire ? (
                                <div className="d-flex flex-column mt-2">
                                    <label className="form-label violet mb-1">Biographie</label>
                                    <textarea
                                        name="bio"
                                        className="artist-bio-textarea"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        rows={3}
                                    />
                                </div>
                            ) : (
                                <p className="artist-bio gris">{displayBio}</p>
                            )}
                        </div>
                    </div>

                    {estProprietaire && (
                        <form
                            className="artist-edit-form d-flex flex-column gap-3 mb-4"
                            onSubmit={handleSave}
                        >
                            <div className="d-flex flex-column flex-md-row gap-3">
                                <div className="flex-fill">
                                    <label className="form-label violet">
                                        Courriel
                                    </label>
                                    <input
                                        type="email"
                                        name="courriel"
                                        className="artist-input"
                                        value={formData.courriel}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="flex-fill">
                                    <label className="form-label violet">
                                        Thème
                                    </label>
                                    <select
                                        name="theme"
                                        className="artist-input"
                                        value={formData.theme}
                                        onChange={handleChange}
                                    >
                                        <option value="clair">Mode clair</option>
                                        <option value="sombre">Mode sombre</option>
                                    </select>
                                </div>
                            </div>

                            <div className="artist-password-group">
                                <label className="form-label violet">
                                    Mot de passe (laisser vide pour ne pas changer)
                                </label>
                                <input
                                    type="password"
                                    name="mot_de_passe"
                                    className="artist-input"
                                    value={formData.mot_de_passe}
                                    onChange={handleChange}
                                />
                            </div>

                            {erreur && (
                                <p className="text-danger small mt-1">{erreur}</p>
                            )}

                            {toast && (
                                <p className="text-success small mt-1">{toast}</p>
                            )}
                        </form>
                    )}

                    <div className="artist-section">
                        <h2 className="fs-4 violet mb-3">Albums</h2>

                        <div className="row g-3">

                            {estProprietaire && (
                                <div className="col-6 col-md-4 col-lg-3">
                                    <div
                                        className="artist-album-card artist-add-album-card rounded p-3 h-100"
                                        onClick={handleAddAlbum}
                                    >
                                        <div className="artist-add-icon">
                                            <i className="bi bi-plus"></i>
                                        </div>
                                        <span className="album-title gris">
                                            Ajouter un album
                                        </span>
                                    </div>
                                </div>
                            )}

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
                                            className="artist-album-card rounded p-2 h-100"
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

                        {!estProprietaire && albums.length === 0 && (
                            <p className="artist-no-album gris mt-2">
                                Cet artiste n’a pas encore d’album.
                            </p>
                        )}
                    </div>

                    {estProprietaire && (
                        <div className="artist-footer-edit mt-4">
                            <button
                                type="button"
                                className="artist-save-button"
                                onClick={handleSave}
                            >
                                Sauvegarder les changements
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
