import random

class ListeLecture:

    DEBUT_LISTE = 0
    def __init__(self, liste_originale=None):
        self.liste_originale = liste_originale or []
        self.liste_en_cours = self.liste_originale.copy()
        self.index_courant = self.DEBUT_LISTE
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

    def mettre_a_jour(self):
        if self.modifie:
            # Appel à la base de donnée avec la self.liste_originale
            return None #TODO

    def convertir_vers_dictionnaire(self):
        return {
            "liste_en_cours": [m.convertir_vers_dictionnaire() for m in self.liste_en_cours],
            "index_courant": self.index_courant,
            "modifie": self.modifie,
        }

