import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import MusicCard from "../components/MusicCard";
import Player from "../components/Player";

import {
    getAllMusics,
    getAllAlbums,
    getAlbumById
} from "../services/music.service";

function Home() {
    const [musics, setMusics] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [currentMusic, setCurrentMusic] = useState(null);
    const [selectedAlbum, setSelectedAlbum] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchHomeData() {
            try {
                const [musicData, albumData] = await Promise.all([
                    getAllMusics(),
                    getAllAlbums()
                ]);

                setMusics(musicData.musics || []);
                setAlbums(albumData.albums || []);
            } catch (error) {
                setMessage(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchHomeData();
    }, []);

    async function openAlbum(albumId) {
        try {
            setMessage("");
            const data = await getAlbumById(albumId);
            setSelectedAlbum(data.album);
        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <div className="home-layout">
            <Sidebar />

            <main className="main-content">
                <header className="home-header">
                    <p className="eyebrow">YOUR MUSIC</p>
                    <h1>Home</h1>
                </header>

                {loading && <p className="muted">Loading music...</p>}
                {message && <p className="error-message">{message}</p>}

                <section>
                    <h2>Popular Songs</h2>

                    {!loading && !message && musics.length === 0 && (
                        <p className="muted">No songs available.</p>
                    )}

                    <div className="music-grid">
                        {musics.map((music) => (
                            <MusicCard
                                key={music._id}
                                music={music}
                                onPlay={setCurrentMusic}
                            />
                        ))}
                    </div>
                </section>

                <section>
                    <h2>Albums</h2>

                    {!loading && !message && albums.length === 0 && (
                        <p className="muted">No albums available.</p>
                    )}

                    <div className="album-grid">
                        {albums.map((album) => (
                            <button
                                className="album-card"
                                key={album._id}
                                onClick={() => openAlbum(album._id)}
                            >
                                <div className="album-cover">◉</div>
                                <h3>{album.title}</h3>
                                <p>
                                    {album.artist?.username || "Unknown Artist"}
                                </p>
                            </button>
                        ))}
                    </div>
                </section>

                {selectedAlbum && (
                    <section>
                        <div className="section-heading">
                            <h2>{selectedAlbum.title}</h2>
                            <button
                                className="secondary-btn"
                                onClick={() => setSelectedAlbum(null)}
                            >
                                Close
                            </button>
                        </div>

                        {selectedAlbum.musics?.length === 0 && (
                            <p className="muted">This album has no songs.</p>
                        )}

                        <div className="music-grid">
                            {selectedAlbum.musics?.map((music) => (
                                <MusicCard
                                    key={music._id}
                                    music={music}
                                    onPlay={setCurrentMusic}
                                />
                            ))}
                        </div>
                    </section>
                )}
            </main>

            <Player currentMusic={currentMusic} />
        </div>
    );
}

export default Home;