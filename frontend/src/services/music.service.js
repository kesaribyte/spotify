import apiRequest from "./api";

export async function getAllMusics() {
    return apiRequest("/api/music");
}

export async function getAllAlbums() {
    return apiRequest("/api/music/albums");
}

export async function getAlbumById(albumId) {
    return apiRequest(`/api/music/albums/${albumId}`);
}