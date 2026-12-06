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
        <div className="container">
            <Navbar />
            <Background />
            <form className="signin-container">
                <p className="title">Bine ai revenit</p>
                <p clasName="title-text">influencer IT!</p>

                <button >Log In</button>
                <a className="text">Forgot password</a>
                <a className="text-1">No account?Press here to <span>sign up</span>.</a>
            </form>
        </div>
    );
}