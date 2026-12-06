import "./SignIn.css";
import mail from ""
import Navbar from "../components/Navbar/Navbar.jsx";
import Background from "../components/Background/Background.jsx";
import Input from "../components/Input/Input.jsx"
import { useState } from "react";

export default function SignInPage(){

    const [remembermail, setRememberMail] = useState()
    const [rememberpassword, setRememberPassword] = useState()

    return (
        <div>
            <Navbar />
            <Background />
            <form className="signin-container">
                <Input text="E-mail" image={mail} setThing={setRememberName}/>
                <Input />
            </form>
        </div>
    );
}