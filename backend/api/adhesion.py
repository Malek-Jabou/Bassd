from fastapi import APIRouter, Request
from modifications_bd import inserer_utilisateur

import re
import smtplib
import ssl
import sqlite3
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

from connection import get_connection

router = APIRouter(
    prefix="/adherer" 
)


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
        inserer_utilisateur(curseur, nom_utilisateur, email, role, mot_passe);
        connexion.commit()
        #__envoyer_courriel_confirmation(email)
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

def __envoyer_courriel_confirmation(email_receveur):
    # TODO Changer de place les informations sensibles

    msg = MIMEMultipart()
    msg['From'] = 'AAA@gmail.com'
    msg['To'] = email_receveur
    msg['Subject'] = "Bass'd: Confirmation de votre compte"
    message = 'Bonjour !'



    texte = f"Bonjour {nom_utilisateur},\n\nMerci de créer un compte. Pour confirmer, cliquez sur : {confirmation_link}\n\n"
    html = f"""
        <html>
            <body>
                <h1>Bass'd</h1>
                <p>Bonjour {nom_utilisateur},</p>
                <p>Afin de valider votre compte, veuillez appuyer sur le lien ci-dessous pour confirmer la création de votre compte :</p>
                <p><a href="{confirmation_link}">Confirmer mon compte</a></p>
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
    with smtplib.SMTP_SSL(smtp_address, smtp_port, context=context) as server:
        # connexion au compte
        email_password = 'my_password'
        server.login(email_adress, email_password)
        # envoi du mail
        server.sendmail(email_address, email_receveur, message.as_string())
