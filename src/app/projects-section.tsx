"use client";

import Image from "next/image";

const projects = [
  {
    name: "De Omgekeerde Stemwijzer",
    description:
      "AI-powered app for the Dutch parliamentary elections 2025. Users ask questions about party positions, and the app retrieves factual answers directly from official party programs using RAG technology. No opinions, only facts.",
    image: "/assets/omgekeerdestemwijzer-banner.png",
    link: "https://de-omgekeerde-stemwijzer.onrender.com/",
  },
  {
    name: "Autopoetsbedrijf Tahsin",
    description:
      "Website for Autopoetsbedrijf Tahsin, a professional car cleaning service. Modern design and clear presentation of services.",
    image: "/assets/Autopoetsbedrijftahsin-project.png",
    link: "https://autopoetsbedrijftahsin.nl/",
  },
  {
    name: "Canbv.nl",
    description:
      "Business website for Canbv.nl, featuring company information and contact details in a clean layout.",
    image: "/assets/Canbv-project.png",
    link: "https://canbv.nl/",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-4 bg-gray-900 text-white flex flex-col items-center">
      <h2 className="text-4xl font-bold mb-10 mt-2 text-teal-400">Projects</h2>
      <div className="max-w-4xl w-full grid gap-12 md:grid-cols-2 mt-8">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-black rounded-xl shadow-lg hover:scale-105 transition-transform duration-200 overflow-hidden"
          >
            <div className="h-48 w-full bg-gray-800 flex items-center justify-center">
              <div className="relative w-full h-48">
                <Image
                  src={project.image}
                  alt={project.name + " banner"}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover rounded-t-xl"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-4 text-teal-300">{project.name}</h3>
              <p className="text-base opacity-80 mb-6">{project.description}</p>
              <span className="inline-block px-4 py-2 bg-teal-400 text-black font-bold rounded">Visit</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
