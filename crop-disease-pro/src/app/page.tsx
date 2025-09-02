"use client";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-gray-900 text-white">
      {/* 🔹 Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/background.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* 🔹 Hero Section */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-16">

        <div className="max-w-2xl mx-auto">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">
            🌿 AI Crop Disease Detector
          </h1>

          {/* 🔹 Premium Underline */}
          <div className="mt-2 h-1 w-24 mx-auto bg-gradient-to-r from-green-400 to-green-600 rounded-full"></div>

          {/* Subtitle */}
          <p className="mt-5 text-lg text-green-100 font-medium">
            Smart Agriculture Powered by{" "}
            <span className="font-bold text-green-300">InteliwareTech</span>
          </p>

          {/* Project Description */}
          <p className="mt-5 text-base md:text-lg text-gray-200 leading-relaxed">
            Detect crop diseases early with advanced deep learning models. Upload
            a leaf image and our AI system will analyze it, identify potential
            diseases, and suggest preventive measures — empowering farmers and
            boosting agricultural productivity.
          </p>

          {/* Buttons */}
          <div className="mt-7 flex justify-center gap-5">
            <a
              href="/predict"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2.5 rounded-full shadow-lg text-base font-semibold transition transform hover:scale-105"
            >
              🌱 Try Prediction
            </a>
            <a
              href="/description"
              className="bg-white/90 text-gray-800 border border-gray-200 px-6 py-2.5 rounded-full shadow-md hover:bg-gray-100 text-base font-semibold transition transform hover:scale-105"
            >
              📖 Learn More
            </a>
          </div>
        </div>
      </main>

      {/* 🔹 Features Section */}
      <section className="relative z-10 py-14 px-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold text-green-300">
            Why Choose Our System?
          </h2>
          <p className="mt-4 text-base md:text-lg text-gray-100">
            Our AI-powered crop disease detection system is designed for
            farmers, researchers, and agronomists to make agriculture smarter
            and more efficient.
          </p>

          {/* Features Grid - Only 3 Boxes */}
          <div className="mt-10 grid md:grid-cols-3 gap-6 text-left">
            <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <h3 className="text-lg font-semibold text-green-300">🚀 Fast Detection</h3>
              <p className="mt-2 text-sm text-gray-200">
                Upload a leaf image and get instant disease prediction with
                confidence score.
              </p>
            </div>

            <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <h3 className="text-lg font-semibold text-green-300">🌱 Disease Insights</h3>
              <p className="mt-2 text-sm text-gray-200">
                Get details about the detected disease along with preventive
                measures and treatments.
              </p>
            </div>

            <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <h3 className="text-lg font-semibold text-green-300">📊 Better Productivity</h3>
              <p className="mt-2 text-sm text-gray-200">
                Reduce crop loss, improve yield quality, and support farmers
                with modern AI solutions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
