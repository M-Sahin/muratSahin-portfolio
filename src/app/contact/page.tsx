"use client";


import { useState, useMemo } from "react";

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


export default function ContactPage() {
  // Dynamische captcha
  const [form, setForm] = useState({ name: "", email: "", question: "", captcha: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [captchaSolved, setCaptchaSolved] = useState(false);

  // Genereer een willekeurige rekensom bij eerste render
  const captcha = useMemo(() => {
    const a = getRandomInt(1, 10);
    const b = getRandomInt(1, 10);
    return { question: `Wat is ${a} + ${b}?`, answer: (a + b).toString() };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.captcha !== captcha.answer) {
      setError("Captcha is incorrect. Please answer the question correctly.");
      return;
    }
    // Send email via Formspree (of vergelijkbare service)
    const res = await fetch("https://formspree.io/f/mayrjvkd", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, email: form.email, question: form.question }),
    });
    if (res.ok) {
      setSubmitted(true);
    } else {
      setError("Er is iets misgegaan. Probeer het later opnieuw.");
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden text-white py-24 px-4">
  {/* Animated gradient background */}
  <div className="absolute inset-0 -z-10 animate-gradient bg-gradient-to-r from-teal-900 via-black to-teal-700 opacity-80"></div>
  <h2 className="text-4xl font-bold mb-10 mt-2 text-teal-400 relative z-10">Contact</h2>
  <form className="bg-gray-900 rounded-xl shadow-lg p-8 w-full max-w-md flex flex-col gap-6 relative z-10" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Naam"
          value={form.name}
          onChange={handleChange}
          required
          className="px-4 py-2 rounded bg-black text-white border border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="px-4 py-2 rounded bg-black text-white border border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        <textarea
          name="question"
          placeholder="Vraag"
          value={form.question}
          onChange={handleChange}
          required
          rows={4}
          className="px-4 py-2 rounded bg-black text-white border border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        <div>
          <label className="block mb-2 font-bold">Captcha: {captcha.question}</label>
          <input
            type="text"
            name="captcha"
            placeholder="Antwoord"
            value={form.captcha}
            onChange={handleChange}
            required
            className="px-4 py-2 rounded bg-black text-white border border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
        </div>
        {error && <div className="text-red-400 font-bold mb-2">{error}</div>}
        {submitted ? (
          <div className="text-green-400 font-bold">Bedankt voor je bericht! Ik neem zo snel mogelijk contact op.</div>
        ) : (
          <button
            type="submit"
            className="px-6 py-3 bg-teal-400 text-black font-bold rounded-lg shadow-lg hover:bg-teal-500 transition"
          >
            Verstuur
          </button>
        )}
      </form>
    </section>
  );
}
