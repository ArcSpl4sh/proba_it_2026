import "./Upload.css";
import Navbar from "../../../components/Navbar/Nasvbar.jsx";
import Bg from "../../../components/OtherBackground/OtherBackground.jsx";

export default function UploadPage() {
    return (
        <>
        <Navbar />
        <Bg />
        <div className="upload-container">
            <div className="upload-video-wrapper">
                <div className="upload-video-text-wrapper">
                    <img />
                    <p className="upload-video-text">Upload video</p>
                </div>
            </div>
            <div className="post-vlog-wrapper">
                <Input />
                <Input />
                <Input />
                <button type="submit" className="post-vlog-button">Post Vlog</button>
            </div>
            <a><div className="upload-exit-wrapper"><img className="upload-exit-photo"/></div></a>
        </div>
        </>
    );
}