import DisplaySafeEmail from "@/app/lib/DisplaySafeEmail";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1a2332] py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">© {year} TubeNotes</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#terms" className="hover:text-gray-300 transition-colors">
              Terms of Service
            </a>
            <a href="#privacy" className="hover:text-gray-300 transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
        <div className="border-t border-[#2d3748] pt-3 text-center text-sm text-gray-500">
          Issues or questions? Contact us at{" "}
          <span className="text-blue-400">
            <DisplaySafeEmail />
          </span>
        </div>
      </div>
    </footer>
  );
}
