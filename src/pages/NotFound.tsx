import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#0f0f13] text-white flex items-center justify-center text-center px-6">
      <div>
        <p className="text-8xl font-extrabold text-violet-500 mb-4">404</p>
        <h1 className="text-2xl font-bold mb-3">Page Not Found</h1>
        <p className="text-zinc-400 mb-8">The page you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-violet-600 hover:bg-violet-500 rounded-xl font-medium transition-all"
        >
          Go Home
        </button>
      </div>
    </div>
  );
}
