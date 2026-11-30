import "./ForgotPassword.css";
import Background from "../../components/Background/Background.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";
import mail from "../../../assets/mail.svg"
export default function ForgotPassword() {
    return (
        <>
            <Navbar />
            <Background />
            <div className="container">
             <p className="title"></p>
             <div className="wrapper-1">
                <img src={mail} />
                <p className="form-text">E-mail</p>
             </div>
             <button className="form-button">Send</button>
            </div>
        </>
    );
}