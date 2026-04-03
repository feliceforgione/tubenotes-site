import Image from "next/image";
import { chromeWebStoreURL } from "@/app/lib/constants";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-[#e8f4fd] to-[#f0f7ff] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Copy */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1976d2] leading-tight mb-6">
            Stop wasting hours watching videos you could read in minutes.
          </h1>
          <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
            TubeNotes uses AI to instantly summarize any YouTube video — giving
            you the key ideas, a full outline, and action items without sitting
            through the whole thing.
          </p>
          <a
            href={chromeWebStoreURL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 rounded-full bg-[#1976d2] text-white font-bold text-base hover:bg-[#1565c0] transition-colors shadow-md"
          >
            Add to Chrome — It&apos;s Free
          </a>
        </div>

        {/* Screenshot */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="rounded-xl shadow-xl overflow-hidden border border-[#1976d2]/10 max-w-md w-full">
            <Image
              src="/AppPromo.jpg"
              alt="TubeNotes extension panel on a YouTube page"
              width={600}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
