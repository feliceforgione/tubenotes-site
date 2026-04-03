import {
  DocumentTextIcon,
  ListBulletIcon,
  CheckCircleIcon,
  QuestionMarkCircleIcon,
  BookmarkIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    icon: DocumentTextIcon,
    name: "Summary",
    description: "Get the core message of any video in seconds",
  },
  {
    icon: ListBulletIcon,
    name: "Outline",
    description: "A structured breakdown of every major point — copy it with one click",
  },
  {
    icon: CheckCircleIcon,
    name: "Action Items",
    description: "Extract the to-dos and takeaways automatically",
  },
  {
    icon: QuestionMarkCircleIcon,
    name: "Questions",
    description: "Thought-provoking questions generated from the video content",
  },
  {
    icon: BookmarkIcon,
    name: "Bookmarks",
    description: "Save key moments from the transcript to revisit later",
  },
  {
    icon: ChatBubbleLeftRightIcon,
    name: "Chat",
    description: "Ask follow-up questions about the video",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-16 px-4 sm:px-6 lg:px-8 scroll-mt-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
          Everything you need from a video, without watching it
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="bg-[#f0f7ff] rounded-xl p-6 flex flex-col items-center gap-3"
            >
              <div className="flex items-center gap-2">
                <feature.icon className="w-8 h-8 text-[#1976d2]" />
                <h3 className="font-semibold text-gray-900 text-base lg:text-lg">{feature.name}</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
