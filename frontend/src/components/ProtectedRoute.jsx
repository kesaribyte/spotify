
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { getCurrentUser } from "../services/auth.service";

function getDashboardPath(role) {
    if (role === "admin") return "/admin";
    if (role === "artist") return "/artist";
    return "/";
}

function ProtectedRoute({ children, role }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        async function checkAuth() {
            try {
                const data = await getCurrentUser();

                if (active) {
                    setUser(data.user);
                }

            } catch (error) {
                if (active) {
                    setUser(null);
                }

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        checkAuth();

        return () => {
            active = false;
        };
    }, []);

    if (loading) {
        return <div className="loading-page">Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {
        return (
            <Navigate
                to={getDashboardPath(user.role)}
                replace
            />
        );
    }

    return children;
}

export default ProtectedRoute;
