export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1a2332] py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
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
    </footer>
  );
}
