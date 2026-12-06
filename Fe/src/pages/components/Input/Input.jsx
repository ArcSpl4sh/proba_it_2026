import  "./Input.css";

export default function Input(props){

    const {text, image, setThing} = props;

    const handleChange = (e) => {
        setThing(e.target.value);
    }
    return (
        <div className="input-wrapper">
            <img src={image} />
            <input type="text" placeholder={text} required onChange={handleChange}/>
        </div>
    );
}