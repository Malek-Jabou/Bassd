import partagerSurReseaux from "../hooks/partagerReseauxSociaux";

export default function boutonListe() {
    const {
        partagerSurFacebook,
        partagerSurX,
        partagerSurWhatsApp,
    } = partagerSurReseaux();

    return (
        <>
        <button type='button' className='playlist-action-btn'>
            <i className="bi bi-share-fill"></i>
             <div className="sort-menu">
                <div className="sort-menu-item" onClick={partagerSurFacebook}>
                    <span>Facebook</span>
                    <i className="bi bi-facebook"></i>
                </div>
                <div className="sort-menu-item" onClick={partagerSurX}>
                    <span>X</span>
                    <i className="bi bi-twitter-x"></i>
                </div>
                <div className="sort-menu-item" onClick={partagerSurWhatsApp}>
                    <span>WhatsApp</span>
                    <i className="bi bi-whatsapp"></i>
                </div>
            </div>
        </button>
        </>

    );

}