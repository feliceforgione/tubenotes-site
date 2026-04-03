import { chromeWebStoreURL } from "@/app/lib/constants";

export default function CTABanner() {
  return (
    <section
      id="get-started"
      className="bg-[#1976d2] py-16 px-4 sm:px-6 lg:px-8 scroll-mt-10"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
          Ready to save time on YouTube?
        </h2>
        <a
          href={chromeWebStoreURL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-8 py-3 rounded-full bg-white text-[#1976d2] font-bold text-base hover:bg-blue-50 transition-colors shadow-md"
        >
          Add to Chrome — It&apos;s Free
        </a>
      </div>
    </section>
  );
}
