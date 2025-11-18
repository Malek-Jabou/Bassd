
class ListeLecture:

    def __init__(self, id_liste=-1, nom_liste="", description="", chemin_image="", musiques=None):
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
            "chemin_image": self.chemin_image,
            "musiques": [m.convertir_vers_dictionnaire() for m in self.musiques],
        }

