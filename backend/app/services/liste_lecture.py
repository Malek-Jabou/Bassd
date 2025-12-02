from app.services import constructeur_chemin as cc

class ListeLecture:

    def __init__(self, id_liste=-1, nom_liste="", nom_createur="", description="", chemin_image="", musiques=None):
        self.id_liste = id_liste
        self.nom_liste = nom_liste
        self.nom_createur = nom_createur
        self.description = description
        self.chemin_image = cc.construire_chemin(chemin_image, cc.URL_FICHIER_PNG, cc.NOM_REP_PNG)
        self.musiques = musiques or []

    def convertir_vers_dictionnaire(self):
        return {
            "id_liste": self.id_liste,
            "nom_liste": self.nom_liste,
            "nom_createur": self.nom_createur,
            "description": self.description,
            "chemin_image": self.chemin_image,
            "musiques": [m.convertir_vers_dictionnaire() for m in self.musiques],
        }