# INF6150-Projet - Bass'd

## Description
Bass'd est une application web de streaming audio moderne axée sur la lecture de musique libre de droit. Elle permet d’écouter de la musique, de créer des listes de lecture, et de découvrir de nouveaux artistes facilement. 

Elle est en developpement dans le cadre du cours **INF6150 - Génie logiciel: conduite de projets informatiques**.


## Installation

Pour installer le projet suivre les étapes suivantes

1. Cloner le projet:


```bash
git clone https://gitlab.info.uqam.ca/ferent.theodor_ilie/inf6150-projet.git
```
2. Utiliser la commande `Make` pour créer l'arborescence du projet
```bash
make all
``` 

## Démarrer l'application
 Il est nécessaire d'utiliser deux terminaux pour faire fonctionner l'application

1. Dans le premier terminal, à partir de la racine du projet, se diriger dans le répertoire `backend/` et y effectuer

```bash
uvicorn main:app --reload
```

*Note: Un environnement virtuel peut être nécessaire pour que la commande fonctionne*

2. Dans un second terminal, depuis la racine du projet, se diriger dans le répertoire `frontend/` et y effectuer

```bash
npm install
npm run dev
```

## Technologies Utilisées
- Frontend: React + Vite
- Backend: FastAPI
- Base de données: sqlite3
- Style: Bootstrap


## Documentation

Les schémas de conception de la base de données se retrouve dans le répertoire `conception/`


## Authors

- [Eva Balan](https://gitlab.info.uqam.ca/balan.eva)
- [Aminata Fam](https://gitlab.info.uqam.ca/fam.aminata)
- [Malek Jabou](https://gitlab.info.uqam.ca/malek_jabou)
- [Theodor Ilie Ferent](https://gitlab.info.uqam.ca/ferent.theodor_ilie)
- [Nicolas Roy](https://gitlab.info.uqam.ca/roy.nicolas.10)


