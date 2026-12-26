
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    uploadMusic,
    createAlbum,
    getAlbums,
    getMusics,
    addSongsToAlbum
} from "../services/artist.service";

import "./ArtistDashboard.css";

function ArtistDashboard() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [musicFile, setMusicFile] = useState(null);
    const [albumTitle, setAlbumTitle] = useState("");

    const [albums, setAlbums] = useState([]);
    const [musics, setMusics] = useState([]);

    const [selectedAlbum, setSelectedAlbum] = useState("");
    const [selectedSongs, setSelectedSongs] = useState([]);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);

    async function loadData() {
        try {
            setError("");

            const [albumData, musicData] = await Promise.all([
                getAlbums(),
                getMusics()
            ]);

            setAlbums(albumData.albums || []);
            setMusics(musicData.musics || []);

        } catch (err) {
            setError(err.message);
        } finally {
            setInitialLoading(false);
        }
    }

    useEffect(() => {
        loadData();
    }, []);

    function clearMessages() {
        setMessage("");
        setError("");
    }

    async function handleUpload(e) {
        e.preventDefault();
        clearMessages();

        if (!title.trim() || !musicFile) {
            setError("Enter a title and select a music file.");
            return;
        }

        const form = e.currentTarget;
        const formData = new FormData();

        formData.append("title", title);
        formData.append("music", musicFile);

        try {
            setLoading(true);

            await uploadMusic(formData);

            setMessage("Music uploaded successfully.");
            setTitle("");
            setMusicFile(null);
            form.reset();

            await loadData();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleCreateAlbum(e) {
        e.preventDefault();
        clearMessages();

        if (!albumTitle.trim()) {
            setError("Enter an album title.");
            return;
        }

        try {
            setLoading(true);

            await createAlbum(albumTitle);

            setAlbumTitle("");
            setMessage("Album created successfully.");

            await loadData();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    function handleSongSelect(songId) {
        setSelectedSongs((previous) => {
            if (previous.includes(songId)) {
                return previous.filter((id) => id !== songId);
            }

            return [...previous, songId];
        });
    }

    async function handleAddSongs(e) {
        e.preventDefault();
        clearMessages();

        if (!selectedAlbum) {
            setError("Select an album.");
            return;
        }

        if (selectedSongs.length === 0) {
            setError("Select at least one song.");
            return;
        }

        try {
            setLoading(true);

            await addSongsToAlbum(selectedAlbum, selectedSongs);

            setMessage("Songs added to album successfully.");
            setSelectedSongs([]);
            setSelectedAlbum("");

            await loadData();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleLogout() {
        navigate("/login");
    }

    if (initialLoading) {
        return (
            <div className="artist-dashboard">
                <h2>Loading Artist Dashboard...</h2>
            </div>
        );
    }

    return (
        <div className="artist-dashboard">

            <header className="dashboard-header">
                <h1>Artist Dashboard</h1>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </header>

            {message && (
                <p className="success-message">{message}</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            <div className="dashboard-content">

                <section className="dashboard-card">
                    <h2>Upload Music</h2>

                    <form onSubmit={handleUpload}>
                        <label>Music Title</label>

                        <input
                            type="text"
                            placeholder="Enter music title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                        <label>Music File</label>

                        <input
                            type="file"
                            accept="audio/*"
                            onChange={(e) =>
                                setMusicFile(e.target.files[0])
                            }
                            required
                        />

                        <button disabled={loading} type="submit">
                            {loading ? "Please wait..." : "Upload Music"}
                        </button>
                    </form>
                </section>

                <section className="dashboard-card">
                    <h2>Create Album</h2>

                    <form onSubmit={handleCreateAlbum}>
                        <label>Album Title</label>

                        <input
                            type="text"
                            placeholder="Enter album title"
                            value={albumTitle}
                            onChange={(e) => setAlbumTitle(e.target.value)}
                            required
                        />

                        <button disabled={loading} type="submit">
                            Create Album
                        </button>
                    </form>
                </section>

                <section className="dashboard-card">
                    <h2>Add Songs to Album</h2>

                    <form onSubmit={handleAddSongs}>
                        <label>Select Album</label>

                        <select
                            value={selectedAlbum}
                            onChange={(e) => setSelectedAlbum(e.target.value)}
                            required
                        >
                            <option value="">Choose an album</option>

                            {albums.map((album) => (
                                <option key={album._id} value={album._id}>
                                    {album.title}
                                </option>
                            ))}
                        </select>

                        <label>Select Songs</label>

                        <div className="song-list">
                            {musics.length === 0 ? (
                                <p>No music available. Upload music first.</p>
                            ) : (
                                musics.map((music) => (
                                    <label
                                        className="song-item"
                                        key={music._id}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedSongs.includes(music._id)}
                                            onChange={() => handleSongSelect(music._id)}
                                        />

                                        <span>{music.title}</span>
                                    </label>
                                ))
                            )}
                        </div>

                        <button
                            disabled={loading || musics.length === 0}
                            type="submit"
                        >
                            Add Songs
                        </button>
                    </form>
                </section>

            </div>
        </div>
    );
}

export default ArtistDashboard;
