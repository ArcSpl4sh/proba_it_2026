import "./SignIn.css";
import mail from "../../assets/mail.svg"
import lock from "../../assets/lock.svg"
import Navbar from "../components/Navbar/Navbar.jsx";
import Background from "../components/Background/Background.jsx";
import Input from "../components/Input/Input.jsx"
import { useState } from "react";

export default function SignInPage(){

    const [remembermail, setRememberMail] = useState()
    const [rememberpassword, setRememberPassword] = useState()

    return (
        <div className="signin-container">
            <Navbar />
            <Background />
            <form className="signin-wrapper">
                <p className="signin-title">Bine ai revenit</p>
                <p clasName="signin-title-text">influencer IT!</p>

                <button classname="signin-button">Log In</button>
                <a className="signin-text">Forgot password</a>
                <a className="signin-text-1">No account?Press here to <span classsName="signin-span">sign up</span>.</a>
            </form>
        </div>
    );
}