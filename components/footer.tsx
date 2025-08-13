export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-gray-600 md:flex-row">
        <div>© {new Date().getFullYear()} Compiler Toolkit</div>
        <div className="flex items-center gap-4">
          <a href="/tools" className="hover:text-red-700">
            Tools
          </a>
          <a href="#" className="hover:text-red-700">
            Privacy
          </a>
          <a href="#" className="hover:text-red-700">
            Terms
          </a>
        </div>
      </div>
    </footer>
  )
}
