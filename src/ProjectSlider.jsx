import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Campus Event Platform",
    details:
      "This platform allows students to register for events, manage schedules, and admins can control participation. It comes with a complete dashboard for tracking event statistics.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
  },
  {
    title: "Portfolio Website",
    details:
      "Modern animated personal portfolio with smooth framer-motion transitions, interactive project showcase, responsive layout, and an integrated contact form to receive direct queries.",
    img: "https://images.unsplash.com/photo-1559028012-481c04fa702d"
  },
  {
    title: "LeetCode Tracker",
    details:
      "LeetCode Tracker is a simple dashboard that displays a user's LeetCode statistics using their username. It shows total solved problems along with Easy, Medium, and Hard difficulty breakdown. The app fetches real-time data from a public API and updates the UI dynamically. It features a clean dark theme with responsive layout and animated stat cards. Built using React, Vite, Tailwind CSS, and Framer Motion.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    link: "https://leetcodetracker-drab.vercel.app/"
  }
];

export default function ProjectSlider() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % projects.length);
  const prev = () =>
    setIndex((index - 1 + projects.length) % projects.length);

  return (
    <section className="py-24 text-center overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        Projects
      </h2>

      <div className="relative h-[520px] flex items-center justify-center">

        {projects.map((p, i) => {
          const position =
            (i - index + projects.length) % projects.length;

          return (
            <motion.div
              key={i}
              className="
              absolute 
              w-[240px] sm:w-[260px] md:w-[300px]
              h-[420px]
              rounded-2xl 
              overflow-hidden 
              shadow-2xl
              "
              animate={{
                scale:
                  position === 0
                    ? 1
                    : position === 1
                    ? 0.9
                    : 0.8,

                x:
                  position === 0
                    ? 0
                    : position === 1
                    ? 120
                    : -120,

                opacity:
                  position === 0
                    ? 1
                    : position === 1
                    ? 0.5
                    : 0.2,

                zIndex:
                  position === 0
                    ? 30
                    : position === 1
                    ? 20
                    : 10
              }}
            >
              <img
                src={p.img}
                className="w-full h-[40%] object-cover"
              />

              <div className="bg-white/10 backdrop-blur-xl h-[60%] p-5 flex flex-col items-center">
                <h3 className="text-lg font-bold text-center text-white mb-2">
                  {p.title}
                </h3>

                <div className="text-gray-300 text-xs leading-relaxed text-justify overflow-y-auto pr-2 flex-grow w-full custom-scrollbar">
                  {p.details}
                </div>

                {p.link && (
                  <div className="mt-4 flex justify-center w-full shrink-0">
                    <a href={p.link} target="_blank" rel="noreferrer" className="w-[85%]">
                      <button className="bg-gradient-to-r from-blue-500 to-indigo-500 w-full py-2.5 rounded-lg text-sm font-bold text-white shadow-lg hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all">
                        Live Demo
                      </button>
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* LEFT */}
        <button
          onClick={prev}
          className="
          absolute 
          left-2 
          top-1/2 
          -translate-y-1/2
          z-50
          bg-white/30
          p-2
          rounded-full
          "
        >
          ◀
        </button>

        {/* RIGHT */}
        <button
          onClick={next}
          className="
          absolute 
          right-2 
          top-1/2 
          -translate-y-1/2
          z-50
          bg-white/30
          p-2
          rounded-full
          "
        >
          ▶
        </button>

      </div>

      {/* POPUP REMOVED */}

    </section>
  );
}