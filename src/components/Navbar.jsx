export default function Navbar() {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <nav className="bg-white/10 backdrop-blur-lg px-5 md:px-8 py-3 rounded-full border border-white/20 shadow-lg">
        <ul className="flex gap-4 md:gap-6 text-sm md:text-base">
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#tech">Tech Stack</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </div>
  );
}