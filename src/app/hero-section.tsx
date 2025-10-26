export default function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white">
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4">Murat Sahin</h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-teal-400">Full Stack Developer</h2>
        <p className="max-w-xl mx-auto text-lg md:text-xl mb-8 opacity-80">
          Welcome to my portfolio! I am a fullstack developer with a background in building modern web applications.
          I'm passionate about creating efficient and scalable solutions using the latest technologies.
          My tech stack includes .NET Core, React, Next.js, EF Core, and more.
        </p>
        <a href="#projects" className="inline-block px-8 py-3 bg-teal-400 text-black font-bold rounded-lg shadow-lg hover:bg-teal-500 transition">View My Work</a>
      </div>
    </section>
  );
}
