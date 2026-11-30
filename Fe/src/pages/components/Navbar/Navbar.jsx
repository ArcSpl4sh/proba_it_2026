import "./Navbar.css";
import logo from "./logo.svg"
export default function Navbar() {
    return (
        <div className="navbar-container">
                        <div className="navbar-wrapper-1">
                            <p className="navbar-text">Vlog</p>
                            <img src={logo} alt="Logo IT" className="navbar-logo" />
                        </div>
                        <div className="navbar-wrapper-2"></div>
                        <p className="navbar-content">Search</p>
                        <p className="navbar-content">Login</p>
                        <p className="navbar-content">Register</p>
                    </div>
    );
}