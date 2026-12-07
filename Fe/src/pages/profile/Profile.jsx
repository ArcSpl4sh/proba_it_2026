import "./Profile.css";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Bg from "../../components/OtherBackground/OtherBackground.jsx";

export default function ProfilePage(){
    return (
        <>
        <Navbar />
                <Bg />
                <div className="profile-container">
                    <div className="profile-top-wrapper">
                    <div className="profile-ellpise"></div>
                    <div className="profile-text-wrapper">
                        <p className="profile-name"></p>
                        <p className="profile-subscribers"></p>
                    </div>
                    </div>
                    <div className="profile-middle-wrapper">
                        <button className="create-post-button">Create Post</button>
                        <p className="profile-vlogs-text">My Vlogs</p>
                        <div className="filters-wrapper">
                            <img />
                            <p className="filters-text">Filters</p>
                        </div>
                    </div>
                    <div className="profile-bottom-wrapper">

                    </div>
                </div>
        </>
    );
}