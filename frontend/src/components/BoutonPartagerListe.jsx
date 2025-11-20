import { useState } from 'react'

export default function boutonListe() {

    function partagerSurFacebook() {
        alert('F')
    }

    function partagerSurX() {
        alert('X')
    }


    function partagerSurWhatsApp() {
        alert('W')
    }

    function partagerSurMessenger() {
        alert('M')
    }

    return (
        <>
        <button type='button' className='playlist-action-btn'>
            <i className="bi bi-share-fill"></i>
             <div className="sort-menu">
                <div className="sort-menu-item" onClick={partagerSurFacebook}>
                    <span>Facebook</span>
                    <i class="bi bi-facebook"></i>
                </div>
                <div className="sort-menu-item" onClick={partagerSurX}>
                    <span>X</span>
                    <i class="bi bi-twitter-x"></i>
                </div>
                <div className="sort-menu-item" onClick={partagerSurWhatsApp}>
                    <span>WhatsApp</span>
                    <i class="bi bi-whatsapp"></i>
                </div>
                <div className="sort-menu-item" onClick={partagerSurMessenger}>
                    <span>Messenger</span>
                    <i class="bi bi-messenger"></i>
                </div>
            </div>
        </button>
        </>

    );

}