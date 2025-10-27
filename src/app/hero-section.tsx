"use client";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden text-white">
  {/* Animated gradient background */}
  <div className="absolute inset-0 -z-10 animate-gradient bg-gradient-to-r from-teal-900 via-black to-teal-700 opacity-80"></div>
  <div className="text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-8 mt-8">Murat Sahin</h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-10 text-teal-400">Full Stack Developer</h2>
        <p className="max-w-xl mx-auto text-lg md:text-xl mb-12 opacity-80">
          Welcome to my portfolio! I am a fullstack developer with a background in building modern web applications.
          I'm passionate about creating efficient and scalable solutions using the latest technologies.
          My tech stack includes .NET Core, React, Next.js, EF Core, and more.
        </p>
        <a href="#projects" className="inline-block px-8 py-3 bg-teal-400 text-black font-bold rounded-lg shadow-lg hover:bg-teal-500 transition">View My Work</a>
      </div>
    </section>
  );
}
