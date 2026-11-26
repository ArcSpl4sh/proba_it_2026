import "./SignUp.css";
import logo from "../../assets/signup/logo.svg";
import turtle from "../../assets/signup/turtle.png";
import selfiestick from "../../assets/signup/selfie-stick.png";
import people from "../../assets/signup/people.png";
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
      <img src={selfiestick} alt="Selfie Stick" className="selfie-stick-image"
      />
      <div className="Register-container">
        <p className="register-title">Pregatit sa devii influencer IT?</p>
        <div className="register-name-container">
            <img></img>
            <p className="register-content">Full Name</p>
        </div>

      </div>
      <img src={people} alt="People" className="people-image" />
    </div>
  );
}
