const audiences = [
  {
    title: "Researchers & Students",
    description: "Get the key points fast without skimming hours of content",
  },
  {
    title: "Professionals",
    description: "Screen videos before committing your time",
  },
  {
    title: "Curious Learners",
    description: "Learn more by watching less",
  },
];

export default function Audience() {
  return (
    <section id="audience" className="bg-[#f0f7ff] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
          Who uses TubeNotes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="bg-white rounded-xl p-6 border-l-4 border-[#1976d2] shadow-sm"
            >
              <h3 className="font-bold text-[#1976d2] mb-2">{audience.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {audience.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
