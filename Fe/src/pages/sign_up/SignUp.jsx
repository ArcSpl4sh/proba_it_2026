import "./SignUp.css";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Bg from "../../components/OtherBackground/OtherBackground.jsx";
import Input from "../../components/Input/Input.jsx"
import lock from "../../assets/lock.svg";
import mail from "../../assets/mail.svg";
import person from "../../assets/person.svg";


export default function SignUpPage() {
    return (
        <>
            <Navbar />
            <Bg />
                <form className="signup-form">
                    <p className="signup-text">Vrei sa devii influencer IT?</p>
                    <Input text={"Full name"} image={person}/>

                    <Input text={"E-mail"} image={mail}/>
                    <Input text={"Password"} image={lock}/>
                    <Input text={"Confirm Password"} image={lock}/>
                    <button type="submit" className="signup-button">Sign Up</button>
                </form>
        </>
    );
}