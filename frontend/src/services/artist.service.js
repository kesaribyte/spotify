
import { apiRequest } from "./api";

export function uploadMusic(formData) {
    return apiRequest("/api/music/upload", {
        method: "POST",
        body: formData
    });
}

export function createAlbum(title) {
    return apiRequest("/api/music/album", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
    });
}

export function getAlbums() {
    return apiRequest("/api/music/albums", {
        method: "GET"
    });
}

export function getMusics() {
    return apiRequest("/api/music/my-music", {
        method: "GET"
    });
}

export function addSongsToAlbum(albumId, musics) {
    return apiRequest(`/api/music/albums/${albumId}/songs`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ musics })
    });
}
