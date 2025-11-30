import MiniMenuProfil from "../../components/MiniMenuProfil"
import Spinner from "../../components/Spinner"
import { useQuery } from "@tanstack/react-query";
import { recupererProfilUtilisateur } from "../../api/utilisateur";

export default function NavigationDashBoard() {

    const { data, isPending } = useQuery({
        queryKey: ["profil_utilisateur"],
        queryFn: recupererProfilUtilisateur,
        staleTime: Infinity,
        cacheTime: Infinity,
    });

    return <>
    
        <div className="navigation-dashboard">

            {isPending ? 
                <Spinner /> 
            : data && 
                <MiniMenuProfil profil={data}/>
            }
        </div>
    
    </>

}