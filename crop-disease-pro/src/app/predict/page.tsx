"use client";
import { useState } from "react";
import Image from "next/image";

export default function PredictPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [isLeafLikely, setIsLeafLikely] = useState<boolean | null>(null);

  // ✅ Same classes as backend
  const trainedClasses = [
    "Potato_Early_blight",
    "Potato_Late_blight",
    "Potato_healthy",
    "Tomato_Early_blight",
    "Tomato_Late_blight",
    "Tomato_Leaf_Mold",
    "Tomato_Septoria_leaf_spot",
    "Tomato_healthy",
    "Wheat_BrownRust",
    "Wheat_Healthy",
    "Wheat_YellowRust",
    "maize_Common_Rust",
    "maize_Gray_Leaf_Spot",
    "maize_Healthy",
    "maize_blight",
    "rice_bacterial_leaf_blight",
    "rice_brown_spot",
    "rice_healthy",
    "rice_leaf_blast",
    "rice_leaf_scald",
    "rice_narrow_brown_spot",
  ];

  // ✅ Leaf detection function
  const analyzeImageIsLeaf = (file: File): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new window.Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const size = 128;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          if (!ctx) return reject();

          ctx.drawImage(img, 0, 0, size, size);
          const imgData = ctx.getImageData(0, 0, size, size).data;

          let greenCount = 0;
          let totalCount = 0;
          for (let i = 0; i < imgData.length; i += 16) {
            const r = imgData[i];
            const g = imgData[i + 1];
            const b = imgData[i + 2];
            const a = imgData[i + 3];
            if (a < 50) continue;
            totalCount++;
            if (g > r * 1.1 && g > b * 1.1 && g > 60) {
              greenCount++;
            }
          }

          const ratio = greenCount / totalCount;
          resolve(ratio >= 0.15);
        };
        img.onerror = () => reject();
        img.src = reader.result as string;
      };
      reader.onerror = () => reject();
      reader.readAsDataURL(file);
    });
  };

  const handleFile = async (f: File | null) => {
    setFile(f);
    setResult(null);
    setWarning(null);
    setIsLeafLikely(null);
    if (f) {
      setPreview(URL.createObjectURL(f));
      try {
        const isLeaf = await analyzeImageIsLeaf(f);
        setIsLeafLikely(isLeaf);
        if (!isLeaf) {
          setWarning("⚠️ Prediction blocked: Uploaded image does not appear to be a leaf.");
        }
      } catch {
        setWarning("⚠️ Could not analyze image. Please try again.");
      }
    } else {
      setPreview(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    if (isLeafLikely === false) {
      setWarning("⚠️ Prediction blocked: Please upload a valid leaf image.");
      return;
    }

    setLoading(true);
    setResult(null);
    setWarning(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setLoading(false);

      if (!data.class || data.class === "Unknown") {
        setWarning("⚠️ Unknown leaf detected. Please upload a valid crop leaf image.");
        setResult(null);
        return;
      }

      if (!trainedClasses.includes(data.class)) {
        setWarning("⚠️ This class is not recognized by the model.");
        setResult(null);
        return;
      }

      // ✅ Set result from backend (includes DB details)
      setResult(data);
    } catch (err) {
      setLoading(false);
      setWarning("⚠️ Something went wrong. Please try again.");
    }
  };

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/background.jpg')" }}></div>
      <div className="absolute inset-0 bg-green-900/40 backdrop-blur-sm"></div>

      <div className="relative z-10 max-w-6xl mx-auto p-8">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-12 justify-center">
          <Image src="/ChatGPT Image Aug 27, 2025, 02_38_24 AM.png" alt="InteliwareTech" width={50} height={50} className="rounded-full shadow-md" />
          <h1 className="text-3xl md:text-4xl font-extrabold text-green-200 drop-shadow-lg">Leaf Disease Prediction</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Upload Box */}
          <div className="bg-white/85 backdrop-blur-md rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition">
            <h2 className="text-2xl font-bold text-green-700 mb-6">Upload Leaf Image</h2>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                  handleFile(e.dataTransfer.files[0]);
                }
              }}
              className={`border-2 border-dashed rounded-xl p-6 cursor-pointer transition ${dragActive ? "border-green-600 bg-green-100" : "border-green-400"}`}
            >
              <p className="text-gray-700 mb-2">Drag & Drop your leaf image here</p>
              <p className="text-sm text-gray-500">or</p>
              <label className="mt-2 px-4 py-2 bg-green-600 text-white rounded-lg cursor-pointer hover:bg-green-700 inline-block">
                Choose File
                <input type="file" accept="image/*" hidden onChange={(e) => handleFile(e.target.files?.[0] || null)} />
              </label>
            </div>

            {preview && <img src={preview} alt="preview" className="w-56 h-56 object-cover mx-auto mt-4 rounded-lg shadow-md border border-green-300" />}

            <button
              onClick={handleUpload}
              disabled={!file || loading || isLeafLikely === false}
              className="mt-6 px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-all"
            >
              {loading ? "Predicting..." : "Predict"}
            </button>
          </div>

          {/* Result Box */}
          <div className="bg-white/85 backdrop-blur-md rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <h2 className="text-2xl font-bold text-green-700 mb-6">Prediction Result</h2>

            {warning && <p className="text-red-600 font-semibold text-lg">{warning}</p>}

            {result && !warning ? (
              <div className="space-y-3 text-green-900 bg-green-50 p-4 rounded-lg border border-green-300 shadow-sm">
                <p><span className="font-bold">Class:</span> {result.class}</p>
                <p><span className="font-bold">Confidence:</span> {(result.confidence * 100).toFixed(2)}%</p>

                {/* ✅ Show DB details */}
                {result.details && typeof result.details === "object" && (
                  <div className="mt-4 space-y-2">
                    <p><span className="font-bold">Symptoms:</span> {result.details.symptoms}</p>
                    <p><span className="font-bold">Cause:</span> {result.details.cause}</p>
                    <p><span className="font-bold">Treatment:</span> {result.details.treatment}</p>
                    <p><span className="font-bold">Prevention:</span> {result.details.prevention}</p>
                  </div>
                )}
              </div>
            ) : (
              !warning && <p className="text-gray-600">Upload a valid leaf image to see prediction.</p>
            )}

            <div className="mt-8">
              <h3 className="text-lg font-bold text-green-700 mb-3">Model is trained on:</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {trainedClasses.map((cls, i) => (
                  <li key={i}>{cls}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
