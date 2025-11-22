function Navbar() {
  // Smooth scroll function
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="bg-white shadow-md py-4 px-8 flex items-center justify-between sticky top-0 z-50">
      {/* Logo */}
      <div
        className="flex items-center space-x-2 cursor-pointer"
        onClick={() => scrollToSection("hero")}
      >
        <img
          src="https://files.codingninjas.in/logo.png"
          alt="Logo"
          className="h-10"
        />
        <h1 className="text-2xl font-bold text-orange-500">Coding Ninjas</h1>
      </div>

      {/* Menu */}
      <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <li
          onClick={() => scrollToSection("courses")}
          className="hover:text-orange-500 cursor-pointer"
        >
          Courses
        </li>
        <li
          onClick={() => scrollToSection("companies")}
          className="hover:text-orange-500 cursor-pointer"
        >
          Companies
        </li>
        <li
          onClick={() => scrollToSection("testimonials")}
          className="hover:text-orange-500 cursor-pointer"
        >
          Testimonials
        </li>
        <li
          onClick={() => scrollToSection("footer")}
          className="hover:text-orange-500 cursor-pointer"
        >
          Contact
        </li>
      </ul>

      {/* Buttons */}
      <div className="space-x-3">
        <button className="border border-orange-500 text-orange-500 px-4 py-1 rounded hover:bg-orange-500 hover:text-white transition">
          Login
        </button>
        <button className="bg-orange-500 text-white px-4 py-1 rounded hover:bg-orange-600 transition">
          Signup
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
