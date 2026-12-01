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
               <form class="signup-card">
  <h2>Pregatit sa devii influencer IT?</h2>

  <div class="input-group">
    <img src={mail} alt="Mail" />
    <input type="text" placeholder="Full name" required />
  </div>

  <div class="input-group">
    <input type="tel" placeholder="Telephone" required />
  </div>

  <div class="input-group">
    <input type="email" placeholder="E-mail" required />
  </div>

  <div class="input-group">
    <input type="password" placeholder="Password" required />
  </div>

  <div class="input-group">
    <input type="password" placeholder="Confirm Password" required />
  </div>

  <button type="submit" class="signup-btn">Sign up</button>
</form>
            </div>
        </div>
    );
}