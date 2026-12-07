import "./HomepageBackground.css";
import homepagebackground from "./homepage_background.png";
import facebook from "./facebook_logo.svg";
import youtube from "./youtube_logo.svg";
import instagram from "./instagram_logo.svg";
import twitch from "./twitch_logo.svg";
import { useState } from "react";

export default function HomepageBackground({ isLoggedIn }){


    return (
        <div className="Homepage-container">
            <img src={homepagebackground} className="HomepageBackground" />
            <div className="Homepage-text-wrapper">
                {isLoggedIn ? (
                    <p className="Homepage-text">Ai intrat in cont! Hatz cu vlog</p>
                ) : (
                    <>
                    <p className="Homepage-text">Bine ai venit la platforma de vloguri a</p>
                    <p className="Homepage-text">departamentului de IT</p>
                    </>
                )}
            </div>
            <div className="Homepage-Socials-wrapper">
                <a href="https://www.instagram.com/it_lsac/"><img src={instagram} className="Social-logo"/></a>
                <a href="https://www.facebook.com/LsacBucuresti"><img src={facebook} className="Social-logo" /></a>
                <a href="https://www.youtube.com/@LSACBucuresti"><img src={youtube} className="Social-logo" /></a>
                <a href="https://www.twitch.tv/lsac_bucuresti"><img src={twitch} className="Social-logo" /></a>
            </div>
        </div>
    );
}