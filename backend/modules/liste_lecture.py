import random

class ListeLecture:

    DEBUT_LISTE = 0
    MODE_ALEATOIRE_ACTIVER = True
    MODE_ALEATOIRE_DESACTIVER = False
    MODE_BOUCLE_ACTIVER = True
    MODE_BOUCLE_DESACTIVER = False

    def __init__(self, liste_originale=None):
        self.liste_originale = liste_originale or []
        self.liste_en_cours = self.liste_originale.copy()
        self.index_courant = self.DEBUT_LISTE
        self.mode_aleatoire = self.MODE_ALEATOIRE_DESACTIVER
        self.en_boucle = self.MODE_BOUCLE_DESACTIVER
        self.modifie = False
    
    def ajouter_musique(self, musique):
        self.liste_originale.append(musique)
        self.liste_en_cours.append(musique)
        self.modifie = True
        return True

    def retirer_musique(self, musique):
        try:
            index = self.liste_originale.index(musique)
            self.liste_originale.remove(musique)
            # Si la musique supprimée est avant ou à l'index courant, on ajuste l'index
            if index <= self.index_courant and self.index_courant > 0:
                self.index_courant -= 1
            self.modifie = True
            return True
        except ValueError:
            return False # La musique n'est pas dans la liste de lecture

    def activer_aleatoire(self):
        self.mode_aleatoire = self.MODE_ALEATOIRE_ACTIVER
        self.liste_en_cours = random.sample(self.liste_originale, len(self.liste_originale))
        self.index_courant = self.DEBUT_LISTE

    def desactiver_aleatoire(self):
        self.mode_aleatoire = self.MODE_ALEATOIRE_DESACTIVER
        self.liste_en_cours = self.liste_originale.copy()
        self.index_courant = self.DEBUT_LISTE
    
    def activer_en_boucle(self):
        self.en_boucle = self.MODE_BOUCLE_ACTIVER

    def desactiver_en_boucle(self):
        self.en_boucle = self.MODE_BOUCLE_DESACTIVER

    def obtenir_musique_actuelle(self):
        if self.liste_en_cours:
            return self.liste_en_cours[self.index_courant]
        return None

    def obtenir_suivante(self):
        # Cas liste en boucle
        if self.en_boucle:
            self.index_courant = (self.index_courant + 1) % len(self.liste_en_cours)
            return self.obtenir_musique_actuelle()
        
        # Vérifier si la fin de la liste est atteinte
        if self.index_courant + 1 < len(self.liste_en_cours):
            self.index_courant += 1
            return self.obtenir_musique_actuelle()
        return None  # Fin de la liste atteinte

    def obtenir_precedante(self):
        # Cas liste en boucle
        if self.en_boucle:
            self.index_courant = (self.index_courant - 1) % len(self.liste_en_cours)
            return self.obtenir_musique_actuelle()
        
        # Vérifier si le debut de la liste est atteinte
        elif self.index_courant - 1 < self.DEBUT_LISTE: 
            self.index_courant -= 1

        # Si on est déjà au début, on met la même chanson
        return self.obtenir_musique_actuelle() 

    def mettre_a_jour(self):
        if self.modifie:
            # Appel à la base de donnée avec la self.liste_originale
            return None #TODO

    def convertir_vers_dictionnaire(self):
        return {
            "nom": self.nom,
            "liste_originale": [m.convertir_vers_dictionnaire() for m in self.liste_originale],
            "liste_en_cours": [m.convertir_vers_dictionnaire() for m in self.liste_en_cours],
            "index_courant": self.index_courant,
            "mode_aleatoire": self.mode_aleatoire,
            "en_boucle": self.en_boucle,
            "modifie": self.modifie,
        }

