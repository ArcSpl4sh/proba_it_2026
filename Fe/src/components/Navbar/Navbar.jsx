import "./Navbar.css";
import it_logo from "./it_logo.png"

export default function Navbar() {
    return (
        <div className="navbar-container">
            <div className="navbar-wrapper-1">
                <p className="navbar-title">Vlog</p>
                <img src={it_logo}/>
            </div>
            <div className="navbar-wrapper-2">
                <p className="navbar-text">Search</p>
                <p className="navbar-text">Login</p>
                <p className="navbar-text">Register</p>
            </div>
        </div>
    );
}