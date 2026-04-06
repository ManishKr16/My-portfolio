import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Campus Event Platform",
    desc: "Manage college events and registrations",
    details:
      "This platform allows students to register for events, manage schedules, and admins can control participation.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
  },
  {
    title: "Portfolio Website",
    desc: "Modern animated portfolio website",
    details:
      "Personal portfolio with animations, responsive layout, and interactive project showcase.",
    img: "https://images.unsplash.com/photo-1559028012-481c04fa702d"
  },
  {
    title: "LeetCode Tracker",
    desc: "Track coding progress and stats",
    details:
      "Tracks solved problems, difficulty breakdown, and coding streak analytics.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
  }
];

export default function ProjectSlider() {
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(null);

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
                className="w-full h-[55%] object-cover"
              />

              <div className="bg-white/10 backdrop-blur-xl h-[45%] p-4 text-left">
                <h3 className="text-md font-bold">
                  {p.title}
                </h3>

                <p className="text-gray-300 mt-1 text-xs">
                  {p.desc}
                </p>

                <button
                  onClick={() => setActive(p)}
                  className="mt-3 bg-pink-500 px-3 py-1 rounded text-xs"
                >
                  View Detail
                </button>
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

      {/* POPUP */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-black border border-white/20 p-6 rounded-xl w-[90%] max-w-md"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <img
                src={active.img}
                className="rounded-lg mb-4"
              />

              <h3 className="text-xl font-bold">
                {active.title}
              </h3>

              <p className="text-gray-300 mt-2">
                {active.details}
              </p>

              <button
                onClick={() => setActive(null)}
                className="mt-4 bg-pink-500 px-4 py-2 rounded"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}