
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { logoutUser } from "../services/auth.service";

import {
    getAllUsers,
    updateUserRole
} from "../services/admin.service";

import "./AdminDashboard.css";

function AdminDashboard() {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    async function loadUsers() {
        try {
            setError("");

            const data = await getAllUsers();

            setUsers(data.users);

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadUsers();
    }, []);

    async function handleRoleChange(userId, role) {
        try {
            setUpdatingId(userId);
            setMessage("");
            setError("");

            const data = await updateUserRole(userId, role);

            setMessage(data.message);

            await loadUsers();

        } catch (error) {
            setError(error.message);

        } finally {
            setUpdatingId(null);
        }
    }

    async function handleLogout() {
        try {
            await logoutUser();
            navigate("/login", { replace: true });

        } catch (error) {
            setError(error.message);
        }
    }

    const totalArtists = users.filter(
        user => user.role === "artist"
    ).length;

    const totalUsers = users.filter(
        user => user.role === "user"
    ).length;

    return (
        <div className="admin-page">
            <header className="admin-header">
                <div>
                    <h1>♫ Spotify Admin</h1>
                    <p>Manage your music platform</p>
                </div>

                <button
                    className="admin-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </header>

            <main className="admin-container">
                <section className="admin-welcome">
                    <h2>Admin Dashboard</h2>
                    <p>
                        Manage registered users and control artist access.
                    </p>
                </section>

                <section className="admin-stats">
                    <div className="admin-stat-card">
                        <span>Total Accounts</span>
                        <strong>{users.length}</strong>
                    </div>

                    <div className="admin-stat-card">
                        <span>Normal Users</span>
                        <strong>{totalUsers}</strong>
                    </div>

                    <div className="admin-stat-card">
                        <span>Approved Artists</span>
                        <strong>{totalArtists}</strong>
                    </div>
                </section>

                <section className="admin-users-section">
                    <div className="admin-section-heading">
                        <div>
                            <h2>Registered Users</h2>
                            <p>Approve or remove artist permissions.</p>
                        </div>

                        <button
                            className="admin-refresh"
                            onClick={loadUsers}
                        >
                            Refresh
                        </button>
                    </div>

                    {message && (
                        <div className="admin-success">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="admin-error">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <p className="admin-loading">
                            Loading users...
                        </p>
                    ) : users.length === 0 ? (
                        <p className="admin-empty">
                            No registered users found.
                        </p>
                    ) : (
                        <div className="admin-table-wrapper">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Username</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.map(user => (
                                        <tr key={user._id}>
                                            <td>{user.username}</td>

                                            <td>{user.email}</td>

                                            <td>
                                                <span
                                                    className={`role-badge role-${user.role}`}
                                                >
                                                    {user.role}
                                                </span>
                                            </td>

                                            <td>
                                                {user.role === "admin" ? (
                                                    <span className="admin-protected">
                                                        Protected
                                                    </span>
                                                ) : user.role === "artist" ? (
                                                    <button
                                                        className="remove-artist-btn"
                                                        disabled={updatingId === user._id}
                                                        onClick={() =>
                                                            handleRoleChange(
                                                                user._id,
                                                                "user"
                                                            )
                                                        }
                                                    >
                                                        {updatingId === user._id
                                                            ? "Updating..."
                                                            : "Remove Artist Access"}
                                                    </button>
                                                ) : (
                                                    <button
                                                        className="approve-artist-btn"
                                                        disabled={updatingId === user._id}
                                                        onClick={() =>
                                                            handleRoleChange(
                                                                user._id,
                                                                "artist"
                                                            )
                                                        }
                                                    >
                                                        {updatingId === user._id
                                                            ? "Updating..."
                                                            : "Approve as Artist"}
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default AdminDashboard;
