from fastapi import APIRouter, Request
from modifications_bd import inserer_utilisateur

import re
import smtplib
import ssl
import sqlite3
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

from dotenv import load_dotenv
import os

import hashlib

from connection import get_connection

router = APIRouter(
    prefix="/adherer" 
)


@router.post("/activer")
async def activerCompte(request: Request):
    donnees = await request.json()
    token = donnees.get("id")
    
    connexion = None
    try: 
        connexion = get_connection()
        curseur = connexion.cursor()
        
        curseur.execute("SELECT id_utilisateur from utilisateurs where est_profil_actif = 0;")
        id_utilisateurs = curseur.fetchall()
        identifiant = None
        for (id_utilisateur,) in id_utilisateurs:
            if (__generer_token_activation(id_utilisateur) == token):
                identifiant = id_utilisateur
                break

        if (identifiant):
            curseur.execute("UPDATE utilisateurs SET est_profil_actif = 1 WHERE id_utilisateur = ?", (identifiant,))
            connexion.commit()
            if curseur.rowcount == 0:
                return {"ok": False, "message": "Utilisateur introuvable ou déjà activé"}
            else:
                return {"ok": True, "message": "Compte activé avec succès"}
        else:
            return {"ok": False, "message": "Lien de confirmation invalide"}
    except Exception as e:
        return {"ok": False, "message": "Erreur lors de l'activation du compte"}
    finally:
        if connexion:
            connexion.close()

@router.post("/")
async def confirmer_adhesion(request: Request):
    donnees = await request.json()
    email = donnees.get("courriel")
    nom_utilisateur = donnees.get("nom")
    mot_passe = donnees.get("motDePasse")
    role = "auditeur"
    
    message_erreur_champs_manquant = "Erreur, un des champs est incorrect ou manquant"
    message_erreur_deja_utilise = "Erreur, le courriel ou le nom d'utilisateur est déjà utilisé"
    message_erreur_base_donnees = "Une erreur est survenu lors de la création du compte. Veuillez réessayer plus tard"
    message_succes_inscription = "Inscription réussie, veuillez vérifier vos courriels pour confirmer votre compte"


    if not __valider_champs(email, nom_utilisateur, mot_passe):
        return {"ok": False, "message": message_erreur_champs_manquant}
            
    connexion = None
    
    try:
        connexion = get_connection()
        curseur = connexion.cursor()
        id = inserer_utilisateur(curseur, nom_utilisateur, email, role, mot_passe);
        connexion.commit()
        token = __generer_token_activation(id)
        lien_confirmation = f"http://localhost:5173/Adhesion/confirmer?token={token}"
        #__envoyer_courriel_confirmation(email, nom_utilisateur, lien_confirmation)
    except sqlite3.IntegrityError as e:
        return {"ok": False, "message" : message_erreur_deja_utilise}
    except Exception as e:
        return {"ok": False, "message": message_erreur_base_donnees}
    finally:
        if connexion is not None:
            connexion.close()
    return {"ok": True, "message": message_succes_inscription}


def __valider_champs(email, nom_utilisateur, mot_passe):
    if not email or not nom_utilisateur or not mot_passe:
        return False
    pattern = re.compile(r"^[\w.-]+@([\w-]+\.)+[\w-]{2,}$", re.IGNORECASE)
    return pattern.match(email) is not None

def __envoyer_courriel_confirmation(email_receveur, nom_utilisateur, lien_confirmation):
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

    texte = f"""Bonjour {nom_utilisateur},

Merci d'avoir créé un compte sur Bass'd !
Pour confirmer votre inscription, veuillez cliquer sur le lien suivant :
{lien_confirmation}

Si vous n'avez pas créé ce compte, ignorez ce message.
"""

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

    texte_mime = MIMEText(texte, "plain")
    html_mime = MIMEText(html, "html")
    
    msg.attach(texte_mime)
    msg.attach(html_mime)
    
    # on crée la connexion
    context = ssl.create_default_context()
    with smtplib.SMTP_SSL(adresse_smtp, port_smtp, context=context) as server:
        # connexion au compte
        server.login(email_transmission, email_motpasse)
        # envoi du mail
        server.sendmail(email_transmission, email_receveur, msg.as_string())

def __generer_token_activation(identifiant):
    secret = os.getenv("SECRET_ACTIVATION")  
    valeur_a_hasher = f"{identifiant}-{secret}".encode("utf-8")
    token = hashlib.sha256(valeur_a_hasher).hexdigest()
    return token
