import { useNavigate } from "react-router-dom";

export default function SelectInputPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-600 to-pink-500 text-white p-6">
      <h1 className="text-3xl font-bold mb-10">Choose an Input Method</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <button
          onClick={() => navigate("/capture")}
          className="bg-white text-purple-700 font-semibold p-6 rounded-xl shadow-xl w-60 hover:scale-105 transition"
        >
          📸 Capture Image
        </button>

        <button
          onClick={() => navigate("/upload")}
          className="bg-white text-purple-700 font-semibold p-6 rounded-xl shadow-xl w-60 hover:scale-105 transition"
        >
          📁 Upload Image
        </button>
      </div>
    </div>
  );
}
