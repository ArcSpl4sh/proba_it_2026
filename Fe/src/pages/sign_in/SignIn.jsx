import "./SignIn.css";
import Background from "../components/Background/Background.jsx";
import Navbar from "../components/Navbar/Navbar.jsx";
/*import Fpassword from "./forgot_password/ForgotPasword.jsx";*/
import SignUpPage from "../sign_up/SignUp.jsx";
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
                    <img src={mail} alt="Mail"/>
                    <p className="form-text">E-mail</p>
                </div>
                <div className="form-wrapper">
                    <img src={lock} alt="Lock"/>
                    <p className="form-text">Password</p>   
                </div>  
            <button className="login-button">Log In</button>
            <a href="#"><p className="forgot-password">Forgot password</p></a>
            <a href="#"><p className="signup-text">No account? Press here to <span className="highlighted-text">sign up</span>.</p></a>
            
        </div>
        </>
    );
 }

 /* <a> tags to be finished in other update */