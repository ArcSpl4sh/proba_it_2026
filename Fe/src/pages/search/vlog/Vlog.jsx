import "./Vlog.css";
import Bg from "../../../components/OtherBackground/OtherBackground.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import Input from "../../../components/Input/Input.jsx";
export default function VlogPage() {
    return (
        <div className="vlog-container"> 
            <img /> 
            <div className="vlog-info-container">
                <p clasName="vlog-title"></p>
                <div className="vlog-info-extins">
                    <p className="vlog-views"></p>
                    <p className="date-posted"></p>
                    <p className="tags-text"></p>
                    <div className="vlog-filter-wrapper"></div>
                </div>
                <p className="vlog-description"></p>
                <p className="comments"></p>
                <Input text={"Leave a comment..."}/>
            </div>
            <img className="turtle-photo"/>
            <p className="vlog-turtles"></p>
        </div>
    );
}