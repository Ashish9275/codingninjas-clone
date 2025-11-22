function CoursesSection() {
  const courses = [
    {
      id: 1,
      title: "Data Structures & Algorithms",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
      desc: "Master DSA and ace technical interviews with expert-led lessons.",
    },
    {
      id: 2,
      title: "Full Stack Web Development",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      desc: "Build real-world web apps using MERN stack and get job ready.",
    },
    {
      id: 3,
      title: "Machine Learning",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      desc: "Learn ML concepts and projects using Python, NumPy, and TensorFlow.",
    },
    {
      id: 4,
      title: "Java with DSA",
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=800&q=80",
      desc: "Learn Java and Data Structures to prepare for coding interviews.",
    },
  ];

  return (
    <section id="courses" className="py-20 bg-gray-50 text-center">
      <h2 className="text-4xl font-bold text-gray-800 mb-12">
        🚀 Popular Courses
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 md:px-16">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1 p-6"
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-44 object-cover mb-4 rounded-lg"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {course.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{course.desc}</p>
            <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition">
              Explore
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CoursesSection;
