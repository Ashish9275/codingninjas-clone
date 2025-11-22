function CompaniesSection() {
  const companies = [
    {
      name: "Microsoft",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    },
    {
      name: "Amazon",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    },
    {
      name: "Google",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    },
    {
      name: "IBM",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    },
  ];

  return (
    <section id="companies" className="py-20 bg-gray-50 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 flex items-center justify-center gap-2">
        💼 Top Companies Hiring Our Graduates
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 md:gap-16 px-8 md:px-20">
        {companies.map((company, index) => (
          <div
            key={index}
            className="flex justify-center items-center bg-white rounded-xl shadow-md hover:shadow-lg p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <img
              src={company.logo}
              alt={company.name}
              title={company.name}
              className="h-14 w-auto max-w-[140px] object-contain opacity-90 hover:opacity-100 transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default CompaniesSection;
