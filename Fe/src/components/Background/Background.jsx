import { useState } from "react";
import "./Background.css";
import Homepage_Nelogat_Desktop from "./Homepage_Nelogat_Desktop.png";
import Homepage_Nelogat_Mediu from "./Homepage_Nelogat_Mediu.png";
import Homepage_Nelogat_Mobil from "./Homepage_Nelogat_Mobil.png";
import facebook from "./facebook_logo.svg";
import youtube from "./youtube_logo.svg";
import instagram from "./instagram_logo.svg";
import twitch from "./twitch_logo.svg";

export default function Background() {

    return (
        <>
        <div className="background-text-wrapper">
            <p className="background-text"></p>
        </div>
        <div className="socials-wrapper">
            <a href="https://www.instagram.com/it_lsac/"><img src={instagram} alt="Instagram Logo"/></a>
            <a href="https://www.facebook.com/LsacBucuresti"><img src={facebook} alt="Facebook Logo"/></a>
            <a href="https://www.youtube.com/@LSACBucuresti"><img src={youtube} alt="Youtube Logo"/></a>
            <a href="https://www.twitch.tv/lsac_bucuresti"><img src={twitch} alt="Twitch Logo"/></a>
        </div>
        </>
    );
}