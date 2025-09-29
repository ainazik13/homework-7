import { Routes, Route, Link } from "react-router-dom";
import Users from "./pages/Users.jsx";
import Posts from "./pages/Posts.jsx";
import Todos from "./pages/Todos.jsx";
import Coins from "./pages/Coins.jsx";

export default function App() {
    return (
        <div>
            <nav style={{ display: "flex", gap: "300px", marginBottom: "20px" }}>
                <Link to="/users">👤 Users</Link>
                <Link to="/posts">📝 Posts</Link>
                <Link to="/todos">✅ Todos</Link>
                <Link to="/coins">💰 Coins</Link>
            </nav>

            <Routes>
                <Route path="/users" element={<Users />} />
                <Route path="/posts" element={<Posts />} />
                <Route path="/todos" element={<Todos />} />
                <Route path="/coins" element={<Coins />} />
            </Routes>
        </div>
    );
}
