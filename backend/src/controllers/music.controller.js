
const musicModel = require("../model/music.model");
const albumModel = require("../model/album.model");
const { uploadFile } = require("../services/storage.service");

async function createMusic(req, res) {
    try {
        const { title } = req.body || {};
        const file = req.file;

        if (!title || !file) {
            return res.status(400).json({
                message: "Title and music file are required"
            });
        }

        const result = await uploadFile(
            file.buffer.toString("base64")
        );

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id
        });

        return res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        });

    } catch (error) {
        console.error("MUSIC UPLOAD ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

async function createAlbum(req, res) {
    try {
        const { title, musics } = req.body || {};

        if (!title) {
            return res.status(400).json({
                message: "Album title is required"
            });
        }

        if (!req.user?.id) {
            return res.status(401).json({
                message: "Login required"
            });
        }

        const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics
        });

        return res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics
            }
        });

    } catch (error) {
        console.error("ALBUM CREATION ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

async function addSongsToAlbum(req, res) {
    try {
        const { albumId } = req.params;
        const { musics } = req.body || {};

        if (!req.user?.id) {
            return res.status(401).json({
                message: "Login required"
            });
        }

        if (!Array.isArray(musics) || musics.length === 0) {
            return res.status(400).json({
                message: "Select at least one song"
            });
        }

        const album = await albumModel.findOne({
            _id: albumId,
            artist: req.user.id
        });

        if (!album) {
            return res.status(404).json({
                message: "Album not found"
            });
        }

        const songIds = [...new Set(musics)];

        const songs = await musicModel.find({
            _id: { $in: songIds },
            artist: req.user.id
        });

        if (songs.length !== songIds.length) {
            return res.status(400).json({
                message: "One or more songs are invalid or do not belong to you"
            });
        }

        const updatedAlbum = await albumModel.findByIdAndUpdate(
            albumId,
            {
                $addToSet: {
                    musics: { $each: songIds }
                }
            },
            { new: true }
        ).populate("musics");

        return res.status(200).json({
            message: "Songs added successfully",
            album: updatedAlbum
        });

    } catch (error) {
        console.error("ADD SONGS ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

// Get all music for the general music feed
async function getAllMusics(req, res) {
    try {
        const musics = await musicModel
            .find()
            .populate("artist", "username email");

        return res.status(200).json({
            message: "Musics fetched successfully",
            musics
        });

    } catch (error) {
        console.error("GET MUSICS ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

// Get only the logged-in artist's music
async function getArtistMusics(req, res) {
    try {
        const musics = await musicModel
            .find({
                artist: req.user.id
            })
            .populate("artist", "username email");

        return res.status(200).json({
            message: "Artist music fetched successfully",
            musics
        });

    } catch (error) {
        console.error("GET ARTIST MUSICS ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

async function getAllAlbums(req, res) {
    try {
        const albums = await albumModel
            .find()
            .select("title artist")
            .populate("artist", "username email");

        return res.status(200).json({
            message: "Albums fetched successfully",
            albums
        });

    } catch (error) {
        console.error("GET ALBUMS ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

async function getAlbumById(req, res) {
    try {
        const { albumId } = req.params;

        const album = await albumModel
            .findById(albumId)
            .populate("artist", "username email")
            .populate("musics");

        if (!album) {
            return res.status(404).json({
                message: "Album not found"
            });
        }

        return res.status(200).json({
            message: "Album fetched successfully",
            album
        });

    } catch (error) {
        console.error("GET ALBUM ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = {
    createMusic,
    createAlbum,
    addSongsToAlbum,
    getAllMusics,
    getArtistMusics,
    getAllAlbums,
    getAlbumById
};
