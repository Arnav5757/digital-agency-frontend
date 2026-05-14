import { motion } from "framer-motion";

import {
  FaCode,
  FaMobileAlt,
  FaDesktop,
} from "react-icons/fa";

const services = [
  {
    title: "Web Development",
    desc: "We build fast, scalable, and responsive web applications using modern technologies like React, Node.js, and MongoDB. Our focus is on creating secure, user-friendly, and high-performance digital experiences for businesses and startups.",
    icon: <FaCode size={40} />,
  },

  {
    title: "Mobile Applications",
    desc: "We develop cross-platform mobile applications with seamless performance and intuitive user interfaces. Our apps are optimized for both Android and iOS platforms to deliver smooth and engaging user experiences.",
    icon: <FaMobileAlt size={40} />,
  },

  {
    title: "Desktop Applications",
    desc: "We create efficient desktop software solutions tailored to business requirements. From management systems to productivity tools, our applications are designed for reliability, performance, and long-term scalability.",
    icon: <FaDesktop size={40} />,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 px-6"
      leading-8
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          
          <h2 className="text-5xl font-bold">
            Our Services
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            We provide end-to-end digital solutions
            designed to help businesses innovate,
            scale, and grow faster.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-8 hover:border-blue-500/40 transition duration-300 shadow-xl"
            >

              {/* Icon */}
              <div className="text-blue-500 mb-6">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">
                {service.desc}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}