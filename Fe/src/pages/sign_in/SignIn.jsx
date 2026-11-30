import "./SignIn.css";
import Background from "../components/Background/Background.jsx";
import Navbar from "../components/Navbar/Navbar.jsx";
import Fpassword from "./forgot_password/ForgotPasword.jsx";
import lock from "../../assets/lock.svg";
import mail from "../../assets/mail.svg";

export default function SignInPage() {
    return (
        <>
        <Navbar />
        <Background />
        <div className="login-container">
            <div>
                <p className="title-text title">Bine ai revenit</p>
                <p className="title-text">influencer IT!</p>
            </div>
                <div className="form-wrapper">
                    <img src={mail} Alt="Mail"/>
                    <p className="form-text">E-mail</p>
                </div>
                <div className="form-wrapper">
                    <img src={lock} Alt="Lock"/>
                    <p className="form-text">Password</p>
                </div>  
            <button className="login-button">Log In</button>
            <a href={fpasword}><p cvlassName="forgot-password">Forgot password</p></a>
        </div>
        </>
    );
 }
