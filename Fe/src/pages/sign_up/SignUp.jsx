import "./SignUp.css";
import person from "./person.svg";
import phone from "./phone.svg";
import mail from "../../assets/mail.svg";
import lock from "../../assets/lock.svg";
import Background from "../components/Background/Background.jsx"
import Navbar from "../components/Navbar/Navbar.jsx"

export default function SignUpPage() {
  return (
    <div>
      <Navbar />
      <Background />
      <div className="register-container">
        <p className="register-title">Pregatit sa devii influencer IT?</p>
        <div className="form-wrapper">
          <img src={person} alt="Person" className="form-icon"/>
          <p className="register-text">Full Name</p>
        </div>
        <div className="form-wrapper">
          <img src={phone} alt="Phone" className="form-icon"/>
          <p className="register-text">Telephone</p>
        </div>
        <div className="form-wrapper">
          <img src={mail} alt="Mail" className="form-icon"/>
          <p className="register-text">Email</p>
        </div>
        <div className="form-wrapper">
          <img src={lock} alt="Lock" className="form-icon"/>
          <p className="register-text">Password</p>
        </div>
        <div className="form-wrapper">
          <img src={lock} alt="Lock" className="form-icon"/>
          <p className="register-text">Confirm Password</p>
        </div>
        <button className="register-button">SignUp</button>
      </div>
    </div>
  );
}
