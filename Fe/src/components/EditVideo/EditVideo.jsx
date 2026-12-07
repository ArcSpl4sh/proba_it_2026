import "./EditVideo.css";

export default function EditVideo(){
    return (
        <div className="edit-video-container">
            <div className="edit-video-top-wrapper">
                
                 <a><div className="edit-video-exit-wrapper"><img className="edit-video-exit-photo"/></div></a>
            </div>
            <button className="delete-button">Delete video</button>
        </div>
    );
}