from fastapi import APIRouter, Request, BackgroundTasks, HTTPException
from app.bd.modifications_bd import inserer_utilisateur

import re
import smtplib
import ssl
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

from dotenv import load_dotenv
import os

router = APIRouter(
    prefix="/adherer" 
)

@router.post("/activer/")
async def activerCompte(request: Request):
    donnees = await request.json()
    identifiant = donnees.get("id")
   
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute(
            "UPDATE utilisateurs SET est_profil_actif = 1 WHERE id_utilisateur = ?",
            (identifiant,)
        )
        connexion.commit()
        if curseur.rowcount == 0:
            return {"ok": False, "message": "Utilisateur introuvable ou déjà activé"}
        else:
            return {"ok": True, "message": "Compte activé avec succès"}

    except Exception:
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")

@router.post("/")
async def confirmer_adhesion(request: Request, background_tasks: BackgroundTasks):
    donnees = await request.json()
    email = donnees.get("courriel")
    nom_utilisateur = donnees.get("nom")
    mot_passe = donnees.get("motDePasse")
    role = (donnees.get("role") or "auditeur").strip().lower()

    message_erreur_champs_manquant = "Erreur, un des champs est incorrect ou manquant"
    message_erreur_role_invalide = "Rôle invalide, veuillez choisir auditeur ou artiste."
    message_succes_inscription = "Inscription réussie, veuillez vérifier vos courriels pour confirmer votre compte"

    if not __valider_champs(email, nom_utilisateur, mot_passe):
        return {"ok": False, "message": message_erreur_champs_manquant}

    if role not in ("auditeur", "artiste"):
        return {"ok": False, "message": message_erreur_role_invalide}

    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()

        id = inserer_utilisateur(curseur, nom_utilisateur, email, role, mot_passe)

        lien_confirmation = f"http://localhost:5173/Adhesion/confirmer?token={id}"
        background_tasks.add_task(
            __envoyer_courriel_confirmation,
            email,
            nom_utilisateur,
            lien_confirmation
        )
        connexion.commit()
        return {"ok": True, "message": message_succes_inscription}

    except Exception as e:
        print("Erreur confirmer_adhesion:", e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")


def __valider_champs(email, nom_utilisateur, mot_passe):
    if not email or not nom_utilisateur or not mot_passe:
        return False
    pattern = re.compile(r"^[\w.-]+@([\w-]+\.)+[\w-]{2,}$", re.IGNORECASE)
    return pattern.match(email) is not None

def __envoyer_courriel_confirmation(email_receveur, nom_utilisateur, lien_confirmation):
    try:
        load_dotenv()
        email_transmission = os.getenv("ADRESSE_EMAIL")
        email_motpasse = os.getenv("MOT_PASSE_EMAIL")
        adresse_smtp = os.getenv("ADRESSE_SMTP")
        port_smtp = int(os.getenv("PORT_SMTP"))

        if not all([email_transmission, email_motpasse, adresse_smtp, port_smtp]):
            print("Certaines variables d'environnement ne sont pas définies correctement dans le fichier .env")
            return

        msg = MIMEMultipart()
        msg['From'] = email_transmission
        msg['To'] = email_receveur
        msg['Subject'] = "Bass'd: Confirmation de votre compte"

        html = f"""
        <html>
            <body style="font-family: Arial, sans-serif;">
                <h2 style="color:#2e6c80;">Bass'd</h2>
                <p>Bonjour <strong>{nom_utilisateur}</strong>,</p>
                <p>Afin de valider votre compte, veuillez appuyer sur le lien ci-dessous :</p>
                <p><a href="{lien_confirmation}" style="color:#1a73e8;">Confirmer mon compte</a></p>
                <p>Si vous n'avez pas créé ce compte, ignorez ce message.</p>
            </body>
        </html>
        """

        html_mime = MIMEText(html, "html")

        msg.attach(html_mime)
    
        # on crée la connexion
        context = ssl.create_default_context()
        with smtplib.SMTP_SSL(adresse_smtp, port_smtp, context=context) as server:
            # connexion au compte
            server.login(email_transmission, email_motpasse)
            # envoi du mail
            server.sendmail(email_transmission, email_receveur, msg.as_string())
    except Exception as e:
        print(e)
