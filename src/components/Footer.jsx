function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Logo and Description */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <img
              src="https://files.codingninjas.in/logo.png"
              alt="Coding Ninjas Logo"
              className="h-10"
            />
            <h2 className="text-2xl font-bold text-orange-500">
              Coding Ninjas
            </h2>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Empowering students to master coding skills and achieve their tech
            dreams 💻. Learn. Practice. Grow. Succeed.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-orange-500 cursor-pointer transition">
              Courses
            </li>
            <li className="hover:text-orange-500 cursor-pointer transition">
              Practice
            </li>
            <li className="hover:text-orange-500 cursor-pointer transition">
              Events
            </li>
            <li className="hover:text-orange-500 cursor-pointer transition">
              Community
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-orange-500 cursor-pointer transition">
              Blog
            </li>
            <li className="hover:text-orange-500 cursor-pointer transition">
              Interview Guide
            </li>
            <li className="hover:text-orange-500 cursor-pointer transition">
              Mentorship
            </li>
            <li className="hover:text-orange-500 cursor-pointer transition">
              Success Stories
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-5 text-2xl">
            <a
              href="https://facebook.com/codingninjas"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange-500 transition"
              title="Facebook"
            >
              🌐
            </a>
            <a
              href="https://twitter.com/CodingNinjasOff"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange-500 transition"
              title="Twitter"
            >
              🐦
            </a>
            <a
              href="https://www.instagram.com/coding.ninjas/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange-500 transition"
              title="Instagram"
            >
              📸
            </a>
            <a
              href="https://www.linkedin.com/school/codingninjas/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange-500 transition"
              title="LinkedIn"
            >
              💼
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-sm text-gray-500 mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} <span className="text-orange-500 font-semibold">Coding Ninjas Clone</span>. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
