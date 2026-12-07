import "./HomeSigned.css";
import Navbar from "../components/Navbar/Navbar.jsx";
import homepage from "../../assets/homepage_nelogat.png";
import Socials from "../components/Socials/Socials.jsx";

export default function HomeSignedPage() {
    return (
        <div>
            <Navbar />
            <img src={homepage} clasName="signedin-homepage-background-image" />
            <div className="signedin-homepage-background-wrapper">
                <p>Ai intrat in cont! Hatz cu vlog</p>
            </div>
            <Socials />
        </div>
    );
}