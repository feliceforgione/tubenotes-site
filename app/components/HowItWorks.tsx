import Image from "next/image";

const steps = [
  {
    number: 1,
    title: "Install the extension",
    description: "Add TubeNotes to Chrome from the Web Store",
  },
  {
    number: 2,
    title: "Add your API key",
    description:
      "Paste in your OpenAI or Google AI API key in extension settings",
  },
  {
    number: 3,
    title: "Open any YouTube video",
    description:
      "A summary panel appears automatically — no extra steps needed",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-16 px-4 sm:px-6 lg:px-8 scroll-mt-10"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
          Get started in 3 steps
        </h2>
        <div className="flex flex-col md:flex-row items-start md:items-start gap-8 md:gap-0">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative flex md:flex-1 items-start md:flex-col md:items-center md:text-center gap-4 md:gap-0 md:px-6"
            >
              {/* Connector line between steps (desktop only) */}
              {index < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-6 left-1/2 w-full border-t-2 border-dashed border-[#1976d2]/30"
                  aria-hidden="true"
                />
              )}

              {/* Step number circle */}
              <div className="relative flex-shrink-0 w-12 h-12 rounded-full bg-[#1976d2] text-white flex items-center justify-center font-bold text-lg md:mb-4 z-10">
                {step.number}
              </div>

              {/* Content */}
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Screenshot */}
        <div className="mt-12 flex justify-center">
          <div className="rounded-xl shadow-xl overflow-hidden border border-[#1976d2]/10 max-w-2xl w-full">
            <Image
              src="/ToolbarScreenshot.jpg"
              alt="TubeNotes panel open on a YouTube video"
              width={800}
              height={500}
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Note */}
        <p className="mt-8 text-center text-sm text-gray-500 italic bg-[#f0f7ff] rounded-lg py-3 px-6 max-w-2xl mx-auto">
          Bring your own API key. No subscriptions, no usage limits beyond your
          own plan.
        </p>
      </div>
    </section>
  );
}
