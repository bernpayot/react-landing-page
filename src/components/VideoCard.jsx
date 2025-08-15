import './VideoCard.css'
import MoreVert from '../assets/video-card/more-vert.svg'

function VideoCard({ thumbnail, title, channel, views, timestamp, duration }) {
    return (
        <div className="video-card">
            <div className="thumbnail-container">
                <img src={thumbnail} alt={title} className="thumbnail" />
                <div className="duration">{duration}</div>
            </div>
            <div className="video-info">
                <div className="channel-avatar">
                    <div className="avatar-placeholder"></div>
                </div>
                <div className="video-details">
                    <h3 className="video-title">{title}</h3>
                    <p className="channel-name">{channel}</p>
                    <div className="video-meta">
                        <span className="views">{views} views</span>
                        <span className="timestamp">{timestamp}</span>
                    </div>
                </div>
                <button className="more-options" aria-label="More options">
                    <img src={MoreVert} alt="More options" />
                </button>
            </div>
        </div>
    );
}

export default VideoCard;