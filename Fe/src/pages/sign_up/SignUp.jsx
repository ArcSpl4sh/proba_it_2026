import "./SignUp.css";
import Navbar from "../components/Navbar/Navbar.jsx";
import Background from "../components/Background/Background.jsx"
import Input from "../components/Input/Input.jsx";
import person from "./person.svg";
import phone from "./phone.svg";
import mail from "../../assets/mail.svg";
import lock from "../../assets/lock.svg";
import { useState } from "react";



export default function SignUpPage() {

  const [remembername, setRememberName] = useState()
  const [rememberphone, setRememberPhone] = useState()
  const [remembermail, setRememberMail] = useState()
  const [rememberpassword, setRememberPassword] = useState()
  const [rememberConfirmPassword, setRememberConfirmPassword] = useState()

    return (
        <div className="signup-container">
            <Navbar />
            <div className="signup-stage">
                <Background />
                <form className="signup-card">
                  <h2 className="signup-title">Pregatit sa devii influencer IT?</h2>
                  <Input text="Full Name" image={person} setThing={setRememberName}/>
                  <Input text="Telephone" image={phone} setThing={setRememberPhone}/>
                  <Input text="E-mail" image={mail} setThing={setRememberMail}/>
                  <Input text="Password" image={lock} setThing={setRememberPassword}/>
                  <Input text="Confirm Password" image={lock} setThing={setRememberName}/>
                  <button className="signup-button">
                    Sign Up
                  </button>
                </form>
            </div>
        </div>
    );
}