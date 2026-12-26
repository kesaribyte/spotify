function MusicCard({ music, onPlay }) {
    return (
        <button
            className="music-card"
            onClick={() => onPlay(music)}
        >
            <div className="music-cover">
                <span>♫</span>
                <span className="play-icon">▶</span>
            </div>

            <h3>{music.title}</h3>
            <p>{music.artist?.username || "Unknown Artist"}</p>
        </button>
    );
}

export default MusicCard;