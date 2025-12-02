import { useQuery } from "@tanstack/react-query";
import { effectuerRecherche } from "../../api/recherche";
import { useEffect, useRef, useState } from "react";
import debounce from "lodash.debounce";

import "./BarreRecherche.css";

export default function BarreRecherche({ setVueActuelle, setResultatsRecherche }) {

    const [texteRecherche, setTexteRecherche] = useState("");

    const { refetch, data, isSuccess } = useQuery({
        queryKey: ["resultats_recherche", texteRecherche],
        queryFn: ({ queryKey }) => effectuerRecherche(queryKey[1]),
        enabled: false,
    });

    const rechercheTemporisee = useRef(
        debounce((motif) => {
            refetch();
        }, 300)
    );

    useEffect(() => {
        if (data) {
            setResultatsRecherche(data);
        }
    }, [data, isSuccess]);

    return <>

        <div className="wrapper-barre-recherche">

            <i className="bi bi-search icone-recherche"></i>

            <input 
                className="barre-recherche" 
                type="search" 
                name="barre-recherche" 
                placeholder="Cherchez-vous quelque chose ?" 
                aria-label="Search"
                onChange={(e) => {
                    const motif = e.target.value;
                    setVueActuelle("search");
                    setTexteRecherche(motif);
                    rechercheTemporisee.current(motif);
                }}
            />
        </div>

    </>
}