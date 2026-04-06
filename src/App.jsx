import { motion } from "framer-motion";
import profile from "./assets/profile.jpg";
import ProjectSlider from "./ProjectSlider";

export default function App() {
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
            I am an MCA student passionate about building modern web
            applications, solving problems and creating beautiful UI designs.
          </p>
        </motion.div>

      </section>

      {/* PROJECT SLIDER */}
      <section id="projects">
        <ProjectSlider />
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 md:px-20 text-center">

        <h2 className="text-3xl font-bold">Contact</h2>

        <div className="flex flex-wrap justify-center gap-4 mt-8">

          <a href="https://www.linkedin.com/in/manish-kumar-802385286/" target="_blank">
            <button className="bg-blue-600 px-6 py-2 rounded-lg">
              LinkedIn
            </button>
          </a>

          <a href="https://www.github.com/manishkr16" target="_blank">
            <button className="bg-gray-800 px-6 py-2 rounded-lg">
              GitHub
            </button>
          </a>

          <a href="https://www.leetcode.com/manishkr16" target="_blank">
            <button className="bg-yellow-500 text-black px-6 py-2 rounded-lg">
              LeetCode
            </button>
          </a>

        </div>

        <p className="mt-6 text-gray-500">📧 manishkumar.tech.in@gmail.com</p>
        <p className="text-gray-500">📞 +91 8862966605</p>

      </section>

    </div>
  );
}