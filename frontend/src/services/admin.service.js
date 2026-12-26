
import apiRequest from "./api";

export function getAllUsers() {
    return apiRequest("/api/admin/users");
}

export function updateUserRole(userId, role) {
    return apiRequest(`/api/admin/users/${userId}/role`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ role })
    });
}
