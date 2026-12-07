import "./Video.css";

export default function Video(){
    return (
        <>
        <div className="video-wrapper">
            <div className="video-photo">
                <img />
            </div>
            <div className="video-title-wrapper">
                <div className="video-info-wrapper">
                    <p className="video-title"></p>
                    <div className="video-views-wrapper">
                        <div className="video-polygon"></div>
                        <p className="video-views-number"></p>
                    </div>
                </div>  
                <div className="video-dots">
                    <div className="video-ellipse"></div>
                    <div className="video-ellipse"></div>
                    <div className="video-ellipse"></div>
                </div>      
           </div>
        </div>
        </>
    );
}