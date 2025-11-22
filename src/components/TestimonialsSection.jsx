function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Aarav Sharma",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "Coding Ninjas completely transformed my career. The mentors are amazing and the content is top-notch! I got placed at Amazon thanks to their DSA course.",
      role: "SDE at Amazon",
    },
    {
      id: 2,
      name: "Neha Patel",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "Loved the interactive teaching style and real-world projects. The full-stack course gave me the confidence to build and deploy apps on my own!",
      role: "Full Stack Developer at Zoho",
    },
    {
      id: 3,
      name: "Rohan Mehta",
      image: "https://randomuser.me/api/portraits/men/56.jpg",
      review:
        "The machine learning course was incredible. The mentors helped me understand every concept deeply, and I landed an internship at Microsoft!",
      role: "ML Intern at Microsoft",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-orange-50 to-white text-center">
      <h2 className="text-4xl font-bold text-gray-800 mb-12">
        💬 What Our Students Say
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6 md:px-20">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-transform duration-300 hover:-translate-y-2 border border-gray-100"
          >
            <img
              src={t.image}
              alt={t.name}
              className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-orange-100"
            />
            <p className="text-gray-700 italic mb-6 leading-relaxed">
              “{t.review}”
            </p>
            <h3 className="text-lg font-semibold text-orange-500">{t.name}</h3>
            <p className="text-sm text-gray-500">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TestimonialsSection;
