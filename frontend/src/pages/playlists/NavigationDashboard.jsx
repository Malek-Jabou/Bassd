import MiniMenuProfil from "../../components/MiniMenuProfil"
import Spinner from "../../components/Spinner"
import BarreRecherche from "./BarreRecherche";
import "./NavigationDashboard.css";

import { useQuery } from "@tanstack/react-query";
import { recupererProfilUtilisateur } from "../../api/utilisateur";

export default function NavigationDashBoard({ setVueActuelle, setResultatsRecherche }) {

    const { data, isPending } = useQuery({
        queryKey: ["profil_utilisateur"],
        queryFn: recupererProfilUtilisateur,
        staleTime: Infinity,
        cacheTime: Infinity,
    });

    return <>
    
        <div className="navigation-dashboard">

            <BarreRecherche setVueActuelle={setVueActuelle} setResultatsRecherche={setResultatsRecherche} />

            {isPending ? 
                <Spinner /> 
            : data && 
                <MiniMenuProfil profil={data}/>
            }
            
        </div>
    
    </>

}