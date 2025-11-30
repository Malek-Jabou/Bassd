import "./BarreRecherche.css";

export default function BarreRecherche() {

    return <>

        <div className="wrapper-barre-recherche">

            <i class="bi bi-search icone-recherche"></i>

            <input 
                className="barre-recherche" 
                type="search" 
                name="barre-recherche" 
                placeholder="Cherchez-vous quelque chose ?" 
                aria-label="Search" 
            />
        </div>

        

    </>
}