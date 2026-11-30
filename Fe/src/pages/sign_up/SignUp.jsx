import "./SignUp.css";
import Navbar from "../components/Navbar/Navbar.jsx";
import Background from "../components/Background/Background.jsx"
import mail from "../../assets/mail.svg";
import lock from "../../assets/lock.svg"

export default function SignUpPage() {
    return (
        <div className="signup-container">
            <Navbar />
            <div className="signup-stage">
                <Background />
                <form>
                    
                </form>
            </div>
        </div>
    );
}