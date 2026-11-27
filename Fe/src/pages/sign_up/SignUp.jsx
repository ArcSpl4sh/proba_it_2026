import "./SignUp.css";
import logo from "../../assets/signup/logo.svg";
import turtle from "../../assets/signup/turtle.png";
import selfiestick from "../../assets/signup/selfie-stick.png";
import people from "../../assets/signup/people.png";
import person from "../../assets/signup/person.svg";
import phone from "../../assets/signup/phone.svg";
import mail from "../../assets/signup/mail.svg";
import lock from "../../assets/signup/lock.svg";

export default function SignUpPage() {
  return (
    <div>
      <div className="navbar">
        <div className="navbar-container">
          <p className="navbar-container-text">Vlog</p>
          <img src={logo} alt="Logo IT" className="navbar-logo" />
        </div>
        <div className="navbar-div"></div>
        <p className="navbar-content">Search</p>
        <p className="navbar-content">Login</p>
        <p className="navbar-content register">Register</p>
      </div>
      <img src={turtle} alt="Turtle" className="turtle-image" />
      <img
        src={selfiestick}
        alt="Selfie Stick"
        className="selfie-stick-image"
      />
      <div className="Register-container">
        <p className="register-title">Pregatit sa devii influencer IT?</p>
        <div className="form-container">
          <img src={person} alt="Person" className="form-image" />
          <p className="register-text">Full Name</p>
        </div>
        <div className="form-container">
          <img src={phone} alt="Phone"></img>
          <p className="register-text">Telephone</p>
        </div>
        <div className="form-container">
          <img src={mail} alt="Mail"></img>
          <p className="register-text">Email</p>
        </div>
        <div className="form-container">
          <img src={lock} alt="Lock"></img>
          <p className="register-text">Password</p>
        </div>
        <div className="form-container">
          <img src={lock} alt="Lock"></img>
          <p className="register-text">Confirm Password</p>
        </div>
        <button className="register-button">SignUp</button>
      </div>
      <img src={people} alt="People" className="people-image" />
    </div>
  );
}
