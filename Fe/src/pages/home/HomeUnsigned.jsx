import "./HomeUnsigned.css";
import Navbar from "../components/Navbar/Navbar.jsx";
import Background from "../components/Background/Background.jsx";

export default function HomeUnsignedPage() {
    return (
        <div className="container">
            <Navbar />
            <Background />
            <div className="background-div"></div>
            <div className="background-text">
                <p className="text">Bine ai venit pe platforma de vloguri a</p>
                <p className="text-1">departamentului de IT!</p>
            </div>
            <img />
            <img />
            <img />
        </div>
    );
}