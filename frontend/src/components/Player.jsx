function Player({ currentMusic }) {
    return (
        <div className="player">
            {currentMusic ? (
                <>
                    <div className="player-info">
                        <h4>{currentMusic.title}</h4>
                        <p>
                            {currentMusic.artist?.username || "Unknown Artist"}
                        </p>
                    </div>

                    <audio
                        key={currentMusic._id}
                        src={currentMusic.uri}
                        controls
                        autoPlay
                    />
                </>
            ) : (
                <p>Select a song to play</p>
            )}
        </div>
    );
}

export default Player;