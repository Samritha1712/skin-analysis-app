import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api"; // ✔ correct import path

export default function UploadPhoto() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    setError("");

    if (!file) {
      setError("Please select an image.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await api.post("/api/v1/analysis/upload-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/result", {
        state: { result: res.data },
      });
    } catch (err) {
      console.error(err);
      setError("Upload failed. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center p-6 gap-4">
      <h2 className="text-2xl font-bold">Upload Photo</h2>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="border p-2 rounded"
      />

      {error && <p className="text-red-600">{error}</p>}

      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg"
      >
        {loading ? "Analyzing..." : "Upload & Analyze"}
      </button>
    </div>
  );
}
