import "./LogoBassd.css";
import BassClef from "../assets/bass_clef.svg?react";

import { Link } from "react-router-dom";

export default function LogoBassd() {

    return <>
        <Link to="/" className="brand text-decoration-none">
            <span>Bass'd</span>
            <BassClef className="clef" />
        </Link>
    </>
}