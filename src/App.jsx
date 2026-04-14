import { useState } from "react";
import { motion } from "framer-motion";
import profile from "./assets/profile.jpg";
import ProjectSlider from "./ProjectSlider";

export default function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleMailSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:manishkumar.tech.in@gmail.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="bg-black text-white overflow-x-hidden relative">

      {/* glow */}
      <div className="absolute w-[400px] h-[400px] bg-pink-500 blur-3xl opacity-30 rounded-full top-0 left-0 pointer-events-none"></div>
      <div className="absolute w-[400px] h-[400px] bg-blue-500 blur-3xl opacity-30 rounded-full bottom-0 right-0 pointer-events-none"></div>

      {/* HERO */}
      <section className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-10 gap-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-xl"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Hi, I'm <br />
            <span className="text-pink-500">Manish Kumar</span>
          </h1>

          <p className="mt-4 text-gray-400">
            I build modern web apps and solve real-world problems.
          </p>

          <div className="flex gap-4 mt-6">

            <a href="#projects">
              <button className="bg-pink-500 px-6 py-2 rounded-lg">
                View Projects
              </button>
            </a>

            <a href="#contact">
              <button className="border border-white px-6 py-2 rounded-lg">
                Contact Me
              </button>
            </a>

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="relative">

            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-blue-500 blur-2xl opacity-40 rounded-full"></div>

            <img
              src={profile}
              className="relative w-64 h-64 md:w-[380px] md:h-[380px] object-cover rounded-full border-4 border-white"
            />
          </div>
        </motion.div>

      </section>

      {/* ABOUT */}
      <section className="py-20 px-6 md:px-20 flex justify-center">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-10 max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold">About Me</h2>

          <p className="mt-4 text-gray-300">
            I am a Full Stack Developer passionate about building modern, responsive,
            and user-friendly web applications. I work with technologies like React,
            JavaScript, Node.js, and Tailwind CSS to create both frontend and backend
            solutions. I enjoy solving real-world problems, integrating APIs, and
            designing clean UI dashboards. I focus on writing scalable code and
            continuously improving my development skills. I am always eager to learn
            new technologies and build impactful projects.

          </p>
        </motion.div>

      </section>

      {/* SKILLS */}
      <section className="py-20 px-6 md:px-20 text-center relative z-10">
        <h2 className="text-4xl font-bold mb-12">My Skills</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { name: "HTML & CSS", level: 90 },
            { name: "JavaScript", level: 85 },
            { name: "React & Vite", level: 80 },
            { name: "Tailwind CSS", level: 90 },
            { name: "Node.js", level: 60 },
            { name: "C++", level: 75 },
          ].map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl text-left shadow-xl backdrop-blur-sm hover:border-pink-500/50 transition-colors"
            >
              <div className="flex justify-between mb-3">
                <span className="font-semibold text-lg text-white">{skill.name}</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-blue-400 font-bold">{skill.level}%</span>
              </div>
              <div className="w-full bg-black/50 rounded-full h-3.5 overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: i * 0.1 + 0.2 }}
                  className="bg-gradient-to-r from-pink-500 to-blue-500 h-full rounded-full shadow-[0_0_15px_rgba(236,72,153,0.6)] relative"
                >
                  <div className="absolute top-0 right-0 bottom-0 left-0 bg-white/20 blur-[2px] rounded-full"></div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECT SLIDER */}
      <section id="projects">
        <ProjectSlider />
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 md:px-20 flex flex-col items-center">
        <h2 className="text-4xl font-bold text-center mb-10">Contact</h2>

        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Contact Details & Links */}
          <div className="flex flex-col gap-8 justify-center bg-white/5 border border-white/10 p-8 rounded-2xl md:text-left text-center shadow-xl backdrop-blur-sm">
            <div>
              <h3 className="text-3xl font-bold text-white mb-3">Get in Touch</h3>
              <p className="text-gray-400">Feel free to reach out to me directly via email or phone, or connect with me on social platforms.</p>
            </div>

            <div className="flex flex-col gap-4">
              <a href="mailto:manishkumar.tech.in@gmail.com" className="text-gray-300 hover:text-pink-500 transition-colors flex items-center md:justify-start justify-center gap-4 text-lg bg-black/30 p-4 rounded-xl">
                <span className="text-2xl">📧</span> <span className="break-all">manishkumar.tech.in@gmail.com</span>
              </a>
              <a href="tel:+918862966605" className="text-gray-300 hover:text-pink-500 transition-colors flex items-center md:justify-start justify-center gap-4 text-lg bg-black/30 p-4 rounded-xl">
                <span className="text-2xl">📞</span> +91 8862966605
              </a>
            </div>

            {/* Social Links inside Contact Details */}
            <div className="flex flex-wrap md:justify-start justify-center gap-3 pt-2">
              <a href="https://www.linkedin.com/in/manish-kumar-802385286/" target="_blank" rel="noreferrer">
                <button className="bg-blue-600 px-5 py-2.5 rounded-lg hover:bg-blue-700 transition font-semibold text-sm">
                  LinkedIn
                </button>
              </a>
              <a href="https://www.github.com/manishkr16" target="_blank" rel="noreferrer">
                <button className="bg-gray-800 px-5 py-2.5 rounded-lg hover:bg-gray-900 transition font-semibold text-sm shadow-md">
                  GitHub
                </button>
              </a>
              <a href="https://www.leetcode.com/manishkr16" target="_blank" rel="noreferrer">
                <button className="bg-yellow-500 text-black px-5 py-2.5 rounded-lg hover:bg-yellow-600 transition font-semibold text-sm shadow-md">
                  LeetCode
                </button>
              </a>
            </div>
          </div>

          {/* Comment Box (Contact Form) */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl shadow-xl backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-6 text-center md:text-left">Send a Direct Message</h3>
            <form onSubmit={handleMailSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col text-left">
                <label className="text-sm font-semibold text-gray-300 mb-2">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  required
                  className="bg-black/60 border border-white/10 rounded-xl p-3.5 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition w-full"
                />
              </div>
              <div className="flex flex-col text-left">
                <label className="text-sm font-semibold text-gray-300 mb-2">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hello Manish, I'd like to talk about..."
                  rows="4"
                  required
                  className="bg-black/60 border border-white/10 rounded-xl p-3.5 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition resize-none w-full"
                ></textarea>
              </div>
              <button type="submit" className="mt-2 bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition shadow-lg shadow-pink-500/40 transform hover:-translate-y-0.5">
                Send to my Email
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}