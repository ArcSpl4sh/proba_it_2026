import "./SignIn.css";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Bg from "../../components/OtherBackground/OtherBackground.jsx";
import Input from "../../components/Input/Input.jsx";
import lock from "../../assets/lock.svg";
import mail from "../../assets/mail.svg";

export default function SignInPage() {
    return (
        <>
            <Navbar />
            <Bg />
            <form className="signin-form">
                <div clasName="signin-wrapper">
                    <p className="signin-text">Bine ai revenit</p>
                    <p className="signin-text">influencer IT!</p>
                </div>
                <Input text={"E-mail"} image={mail}/>
                <Input text={"Password"} image={lock}/>
                <button type="submit" className="signin-button">Log in</button>
                <a href="#" className="signin-anchor-1"><p className="signin-link">Forgot password</p></a>
                <a href="#" className="signin-anchor-2"><p clkassName="signin-link">No account? Press here to<span className="signin-span">sign up</span>.</p></a>
            </form>
        </>
    );
}