import { useState } from "react";
import { motion } from "framer-motion";

const data = {
  Frontend: [
    "React",
    "Angular",
    "Vue",
    "Next.js",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
  ],

  Backend: [
    "Node.js",
    "Express.js",
    "Python/Django",
    "Java Spring Boot",
    "Go",
  ],

  Database: [
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "Redis",
  ],

  DevOps: [
    "Docker",
    "AWS",
    "Vercel",
    "Heroku",
    "GitHub Actions",
  ],
};

export default function TechStack() {
  const [active, setActive] = useState("Frontend");

  return (
    <section
      id="tech"
      className="py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold">
            Technology Stack
          </h2>

          <p className="text-gray-400 mt-6 text-lg max-w-3xl mx-auto">
            We leverage modern technologies and scalable
            development tools to build secure, efficient,
            and high-performing digital products.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">

          {Object.keys(data).map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-7 py-3 rounded-full transition duration-300 font-medium
              
              ${
                active === tab
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-white/5 border border-white/10 hover:border-blue-500/40"
              }`}
            >
              {tab}
            </button>
          ))}

        </div>

        {/* Technologies */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >

          {data[active].map((tech, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-blue-500/40 hover:-translate-y-1 transition duration-300"
            >
              <h3 className="text-lg font-medium">
                {tech}
              </h3>
            </div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}