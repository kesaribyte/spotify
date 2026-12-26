import apiRequest from "./api";

export async function registerUser(userData) {
    return apiRequest("/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });
}

export async function loginUser(userData) {
    return apiRequest("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });
}

export async function getCurrentUser() {
    return apiRequest("/api/auth/me");
}

export async function logoutUser() {
    return apiRequest("/api/auth/logout", {
        method: "POST"
    });
}