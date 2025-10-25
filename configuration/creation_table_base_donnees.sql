CREATE TABLE IF NOT EXISTS utilisateurs (
  id_utilisateur INTEGER PRIMARY KEY,
  nom_utilisateur TEXT UNIQUE NOT NULL,
  adresse_courriel TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK(role in ('auditeur', 'artiste')),
  mot_passe TEXT NOT NULL,
  est_profil_actif BOOLEAN NOT NULL,
  date_limite_activation DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS musiques (
  id_musique INTEGER PRIMARY KEY,
  id_artiste INTEGER NOT NULL,
  titre TEXT NOT NULL,
  duree INTEGER NOT NULL,
  date_publication DATE NOT NULL,
  paroles TEXT,
  chemin_mp3 TEXT NOT NULL,
  UNIQUE(id_artiste, titre),
  FOREIGN KEY (id_artiste) REFERENCES utilisateurs(id_utilisateur)
);

CREATE TABLE IF NOT EXISTS profils (
  id_profil INTEGER PRIMARY KEY,
  id_utilisateur INTEGER NOT NULL UNIQUE,
  id_derniere_chanson_jouee INTEGER,
  biographie TEXT,
  pays TEXT,
  date_creation_compte DATE NOT NULL,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id_utilisateur) ON DELETE CASCADE,
  FOREIGN KEY (id_derniere_chanson_jouee) REFERENCES musiques(id_musique) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS preferences (
  id_preference INTEGER PRIMARY KEY,
  id_utilisateur INTEGER NOT NULL UNIQUE,
  volume_principal INTEGER NOT NULL,
  theme_application TEXT NOT NULL CHECK(theme_application in ('clair', 'sombre')),
  langue_systeme TEXT NOT NULL,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id_utilisateur) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS listes_lecture (
  id_liste_lecture INTEGER PRIMARY KEY,
  id_utilisateur INTEGER NOT NULL,
  nom_liste TEXT NOT NULL,
  description_liste TEXT,
  nom_createur TEXT NOT NULL,
  date_creation DATE NOT NULL,
  est_publique BOOLEAN NOT NULL,
  chemin_image TEXT,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id_utilisateur) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS albums (
  id_album INTEGER PRIMARY KEY,
  id_artiste INTEGER NOT NULL,
  titre TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type in ('single', 'microalbum', 'album', 'compilation')),
  date_publication DATE NOT NULL,
  chemin_image TEXT,
  UNIQUE (id_artiste, titre, type),
  FOREIGN KEY (id_artiste) REFERENCES utilisateurs(id_utilisateur)
);

CREATE TABLE IF NOT EXISTS albums_musiques (
    id_album INTEGER NOT NULL,
    id_musique INTEGER NOT NULL,
    PRIMARY KEY (id_album, id_musique),
    FOREIGN KEY (id_album) REFERENCES albums(id_album) ON DELETE CASCADE,
    FOREIGN KEY (id_musique) REFERENCES musiques(id_musique) ON DELETE CASCADE
  );

CREATE TABLE IF NOT EXISTS listes_musiques (
    id_liste_lecture INTEGER NOT NULL,
    id_musique INTEGER NOT NULL,
    PRIMARY KEY (id_liste_lecture, id_musique),
    FOREIGN KEY (id_liste_lecture) REFERENCES listes_lecture(id_liste_lecture) ON DELETE CASCADE,
    FOREIGN KEY (id_musique) REFERENCES musiques(id_musique) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS artistes_musiques (
    id_artiste INTEGER NOT NULL,
    id_musique INTEGER NOT NULL,
    PRIMARY KEY (id_artiste, id_musique),
    FOREIGN KEY (id_artiste) REFERENCES utilisateurs(id_utilisateur) ON DELETE CASCADE,
    FOREIGN KEY (id_musique) REFERENCES musiques(id_musique) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS artistes_albums (
    id_artiste INTEGER NOT NULL,
    id_album INTEGER NOT NULL,
    PRIMARY KEY (id_artiste, id_album),
    FOREIGN KEY (id_artiste) REFERENCES utilisateurs(id_utilisateur) ON DELETE CASCADE,
    FOREIGN KEY (id_album) REFERENCES albums(id_album) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS genres_musicaux (
  id_genre INTEGER PRIMARY KEY,
  nom_genre TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS musiques_genre (
    id_musique INTEGER NOT NULL,
    id_genre INTEGER NOT NULL,
    PRIMARY KEY (id_musique, id_genre),
    FOREIGN KEY (id_musique) REFERENCES musiques(id_musique) ON DELETE CASCADE,
    FOREIGN KEY (id_genre) REFERENCES genres_musicaux(id_genre) ON DELETE CASCADE
);
