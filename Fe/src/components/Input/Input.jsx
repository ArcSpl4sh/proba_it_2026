import "./Input.css";

export default function Input(props){

    const {text, image} = props

    return (
        <div className="input-wrapper">
        <img className="input-image" />
        <input type="text" placeholder=""></input>
        </div>
    );
}