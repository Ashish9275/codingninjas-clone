function HeroSection() {
  return (
    <section
      id="hero"
      className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-20 px-6 md:px-16 flex flex-col-reverse md:flex-row items-center justify-between"
    >
      {/* Left Text Section */}
      <div className="md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Master Coding Skills with <br />
          <span className="text-yellow-300">Coding Ninjas</span>
        </h1>
        <p className="text-lg md:text-xl text-orange-100 max-w-md mx-auto md:mx-0">
          Learn from industry experts and become job-ready with interactive
          courses, coding practice, and live mentorship.
        </p>
        <button className="bg-white text-orange-600 font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition">
          Explore Courses 🚀
        </button>
      </div>

      {/* Right Image Section */}
      <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
        <img
          src="https://cdn.pixabay.com/photo/2017/01/31/20/16/coding-2025930_1280.png"
          alt="Coding Illustration"
          className="w-80 md:w-[28rem] rounded-xl shadow-2xl object-cover border-4 border-white"
          onError={(e) => {
            e.target.src =
              'https://via.placeholder.com/400x300.png?text=Coding+Image+Not+Found';
          }}
        />
      </div>
    </section>
  );
}

export default HeroSection;
