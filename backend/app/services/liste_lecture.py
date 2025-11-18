
class ListeLecture:

    URL_FICHIER_PNG = "http://localhost:8000/fichiers_png/"

    def __init__(self, id_liste=-1, nom_liste="", description="", chemin_image="", musiques=None):
        print(chemin_image)
        self.id_liste = id_liste
        self.nom_liste = nom_liste
        self.description = description
        self.chemin_image = chemin_image
        self.musiques = musiques or []

    def convertir_vers_dictionnaire(self):
        return {
            "id_liste": self.id_liste,
            "nom_liste": self.nom_liste,
            "description": self.description,
            "chemin_image": self.__construire_chemin(self.chemin_image),
            "musiques": [m.convertir_vers_dictionnaire() for m in self.musiques],
        }

    def __construire_chemin(self, chemin):
        if chemin is None:
            return ""
        pos = chemin.find("fichiers_png/")
        if pos != -1:
            return self.URL_FICHIER_PNG + chemin[pos + len("fichiers_png/"):] 
        else:
            return chemin
