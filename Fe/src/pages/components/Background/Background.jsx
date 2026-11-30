import "./Background.css";
import turtle from "./turtle.png";
import selfiestick from "./selfie-stick.png";
import people from "./people.png";

export default function Background() {
    return (
        <>
        <img src={turtle} alt="Turtle" className="turtle-image"/>
        <img src={selfiestick} alt="Selfie Stick" className="selfie-stick-image"/>
        <img src={people} alt="People" className="people-image"/>
        </>
    );
}