import "./Navbar.css";
import logo from "./logo.svg"
export default function Navbar() {
    return (
        <div className="navbar-container">
            <div className="navbar-wrapper-1">
                <p className="navbar-wrapper-text">Vlog</p>
                <img src={logo} className="logo" />
            </div>
            <div className="navbar-wrapper-2">
                <p className="navbar-text">Search</p>
                <p className="navbar-text">Login</p>
                <p className="navbar-text">Register</p>
            </div>
        </div>
    );
}