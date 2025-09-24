"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  const handleMouseMove = (e: MouseEvent) => {
    setMouseX(e.clientX);
    setMouseY(e.clientY);
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative overflow-hidden">

      {/* Cursor-following Neon Particle Trails */}
      <div
        className="pointer-events-none absolute w-6 h-6 bg-cyan-400 rounded-full blur-xl animate-pulse"
        style={{ left: mouseX - 12, top: mouseY - 12 }}
      />
      <div
        className="pointer-events-none absolute w-4 h-4 bg-pink-400 rounded-full blur-lg animate-pulse"
        style={{ left: mouseX - 8, top: mouseY - 8 }}
      />

      {/* Floating Neon Lines Background */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="absolute h-0.5 w-64 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-400 opacity-30 animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            transform: `rotate(${Math.random() * 360}deg)`,
            animationDuration: `${5 + Math.random() * 10}s`,
          }}
        />
      ))}

      {/* Cosmic Particles */}
      <div className="absolute inset-0 -z-10">
        {Array.from({ length: 120 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-white rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${1 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <div className="relative">
        <img
          src="raza.jpg"
          alt="Ultimate Cosmic Hero"
          className="w-normal h-50 object-cover brightness-50"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-blue px-6">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-2xl animate-pulse">
            Welcome to the Ultimate Cosmic AI Hub
          </h1>
          <p className="text-xl mb-6 drop-shadow-md">
            Explore ultra-futuristic AI, cyber tech, and interactive glowing innovations.
          </p>
          <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500 animate-pulse">
            Explore the Galaxy
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-6xl mx-auto px-6 py-16 text-center relative">
        <h2 className="text-4xl font-extrabold text-white mb-10">Our Cosmic Focus</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Artificial Intelligence", desc: "Innovative AI models and cosmic solutions shaping the future.", color: "text-pink-400" },
            { title: "Cyber Technology", desc: "Next-gen cybersecurity and interactive galactic networks.", color: "text-yellow-400" },
            { title: "Futuristic Innovations", desc: "Interactive projects and cosmic AI experiences.", color: "text-cyan-400" }
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl border border-cyan-400 transition duration-500 hover:scale-105 transform rotate-3 relative"
            >
              {/* Orbiting Particles */}
              {Array.from({ length: 5 }).map((_, j) => (
                <div
                  key={j}
                  className="absolute w-2 h-2 bg-white rounded-full opacity-50 animate-spin-slow"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                  }}
                />
              ))}
              <h3 className={`text-2xl font-semibold mb-2 ${item.color}`}>{item.title}</h3>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Section */}
      <div id="projects" className="bg-gradient-to-r from-gray-900 via-gray-800 to-black py-16 relative">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-10">Interactive Cosmic Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["AI Robotics", "Cyber Networks", "Futuristic Demos"].map((title, i) => (
              <div key={i} className="p-4 bg-gray-700 rounded-xl shadow-xl hover:shadow-2xl transition duration-500 transform hover:rotate-6 hover:scale-105 animate-pulse relative">
                <img
                  src={`https://source.unsplash.com/300x200/?technology,ai,${i}`}
                  alt={title}
                  className="rounded mb-2 w-full"
                />
                {/* Orbiting Particles */}
                {Array.from({ length: 4 }).map((_, j) => (
                  <div
                    key={j}
                    className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-50 animate-spin-slow"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
                <h4 className="font-semibold text-lg text-pink-400">{title}</h4>
                <p className="text-gray-300">Interactive AI & cyber projects in a cosmic theme.</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center relative">
        <h2 className="text-4xl font-extrabold text-white mb-6">Connect with Us</h2>
        <p className="text-gray-300 mb-6">
          Reach out for cosmic AI & cyber collaborations or futuristic tech projects!
        </p>
        <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500 animate-pulse">
          Contact the Galaxy
        </button>
      </div>
    </section>
  );
}
