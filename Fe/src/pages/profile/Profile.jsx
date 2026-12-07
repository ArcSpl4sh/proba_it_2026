import "./Profile.css";
import Navbar from "../components/Navbar/Navbar.jsx";
import Background from "../components/Background/Background.jsx";
import camera from "./camera.svg";
import filter from "./filter.svg";

export default function Profile(){
    return (
        <div>
            <Navbar />
            <Background />
            <div className="profile-container">
                <div>
                    <div className="circle">
                        <img src={camera} className="icon" />
                    </div>
                    <div className="user-info-wrapper">
                        <p className="username"></p>
                        <p className="subsribers"></p>
                    </div>
                    <button className="edit">
                    Edit Profile
                    </button>
                </div>
                <div className="vlogs-container">
                    <div className="top">
                        <button>
                        Create Post
                    </button>
                    <p clasName="vlogs-title">My Vlogs</p>
                    <button>
                        <img src={filter} className="filter-logo" />
                        Filters
                    </button>
                    </div>
                    <div clasName="videos-grid">
                        <div></div>
                    </div>
                </div>
            </div>
        </div>
    );
}