import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/auth.service";

function Sidebar() {
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logoutUser();
            navigate("/login", { replace: true });
        } catch (error) {
            alert(error.message);
        }
    }

    return (
        <aside className="sidebar">
            <div className="brand">♫ Spotify</div>

            <nav>
                <ul>
                    <li className="active">⌂ Home</li>
                </ul>
            </nav>

            <button className="secondary-btn" onClick={handleLogout}>
                Logout
            </button>
        </aside>
    );
}

export default Sidebar;