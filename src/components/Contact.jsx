import { useState } from "react";
import axios from "axios";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await axios.post(
        "http://localhost:5000/api/contact",
        formData
      );

      toast.success("Message sent successfully!");

      setFormData({
        fullName: "",
        email: "",
        description: "",
      });
    } catch (error) {
      toast.error("Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="py-28 px-6"
    >
      <ToastContainer />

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
            Get In Touch
          </h2>

          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            Have a project idea or business inquiry?
            Let’s collaborate and build something amazing together.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 flex flex-col gap-6"
        >

          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="bg-black/20 border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500 transition"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-black/20 border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500 transition"
          />

          <textarea
            rows="6"
            name="description"
            placeholder="Tell us about your project..."
            value={formData.description}
            onChange={handleChange}
            required
            className="bg-black/20 border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500 transition resize-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 transition duration-300 rounded-xl py-4 font-semibold text-lg"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </motion.form>
      </div>
    </section>
  );
}