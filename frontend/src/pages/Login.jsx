
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    loginUser,
    getCurrentUser
} from "../services/auth.service";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(e) {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            await loginUser({ email, password });

            const data = await getCurrentUser();

            if (data.user.role === "admin") {
                navigate("/admin", { replace: true });
            } else if (data.user.role === "artist") {
                navigate("/artist", { replace: true });
            } else {
                navigate("/", { replace: true });
            }

        } catch (error) {
            setMessage(error.message);

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="brand">♫ Spotify</div>

                <h1>Welcome back</h1>
                <p className="muted">Login to your account.</p>

                <form className="app-form" onSubmit={handleLogin}>
                    <label>
                        Email

                        <input
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Password

                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </label>

                    {message && (
                        <p className="error-message">{message}</p>
                    )}

                    <button
                        className="primary-btn"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="auth-footer">
                    New here? <Link to="/register">Create an account</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
