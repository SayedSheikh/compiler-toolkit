import Link from "next/link"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="container mx-auto flex h-16 items-center px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-red-600 font-bold text-white">
            C
          </span>
          <span className="text-base font-semibold tracking-tight">Compiler Toolkit</span>
          <span className="sr-only">Home</span>
        </Link>
        <nav className="ml-8 flex items-center gap-6">
          <Link href="/tools" className="text-sm font-medium text-gray-800 hover:text-red-700">
            Tools
          </Link>
        </nav>
        <div className="ml-auto" />
      </div>
    </header>
  )
}
