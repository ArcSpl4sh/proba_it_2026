import "./HomeUnsigned.css";
import Navbar from "../components/Navbar/Navbar.jsx";
import homepage from "../../assets/homepage_nelogat.png";
import Socials from "../components/Socials/Socials.jsx";

export default function HomeUnsignedPage() {
    return (
        <div>
            <Navbar />
            <img src={homepage} clasName="unsgined-homepage-background-image" />
            <div className="unsigned-homepage-background-wrapper">
                <p>Bine ai venit pe platforma de vloguri a</p>
                <p>departamentului de IT!</p>
            </div>
        </div>
    );
}