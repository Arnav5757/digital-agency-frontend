import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-5xl text-center">
        
        {/* Small Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-4 py-2 mb-6 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm"
        >
          Modern IT Solutions & Digital Innovation
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          Transforming Ideas Into{" "}
          <span className="text-blue-500">
            Digital Reality
          </span>
        </motion.h1>

        {/* Sub Heading */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-8 text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
        >
          We create powerful web, mobile, and desktop applications
          using modern technologies to help businesses scale faster
          and deliver exceptional digital experiences.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-full text-white font-medium transition duration-300 hover:scale-105"
          >
            Get In Touch
          </a>

          <a
            href="#services"
            className="border border-white/20 hover:border-blue-500 px-8 py-4 rounded-full text-white font-medium transition duration-300 hover:bg-white/5"
          >
            Explore Services
          </a>
        </motion.div>

      </div>
    </section>
  );
}