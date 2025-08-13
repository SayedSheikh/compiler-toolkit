import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Hammer, Sigma, Workflow } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "@/components/nav"
import Footer from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(239,68,68,0.15),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(239,68,68,0.12),transparent_50%)]" />
        <div className="container mx-auto px-6 py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
                Compiler Design Toolkit
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
                Build, Analyze, and Transform Grammars with Confidence
              </h1>
              <p className="mt-4 max-w-prose text-lg text-gray-600">
                A professional, course-ready suite to compute FIRST/FOLLOW, eliminate left recursion, perform left
                factoring, and test regular expressions. Designed for clarity and correctness.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/tools"
                  className="inline-flex h-11 items-center rounded-md bg-red-600 px-6 text-sm font-medium text-white shadow transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  Open Tools
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <a
                  href="#features"
                  className="inline-flex h-11 items-center rounded-md border border-gray-300 bg-white px-6 text-sm font-medium text-gray-900 shadow-sm transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
                >
                  Learn More
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder-llwk6.png"
                alt="Abstract compiler visuals"
                width={680}
                height={460}
                className="mx-auto aspect-[4/3] rounded-xl border border-red-100 bg-white object-cover shadow-sm"
              />
              <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-red-200/60 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-red-300/50 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Everything you need for CFGs and Regex</h2>
            <p className="mt-3 text-gray-600">
              A focused, academic-grade toolkit. No clutter. Just the essentials implemented correctly.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-red-100">
              <CardHeader className="space-y-2">
                <Sigma className="h-6 w-6 text-red-600" />
                <CardTitle>FIRST & FOLLOW</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-600">
                Paste any CFG, get a clean table of FIRST and FOLLOW sets. FOLLOW includes the end marker: {"$"}.
              </CardContent>
            </Card>
            <Card className="border-red-100">
              <CardHeader className="space-y-2">
                <Workflow className="h-6 w-6 text-red-600" />
                <CardTitle>Left Recursion</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-600">
                Eliminates indirect and immediate left recursion where present; otherwise, clearly reports none.
              </CardContent>
            </Card>
            <Card className="border-red-100">
              <CardHeader className="space-y-2">
                <Hammer className="h-6 w-6 text-red-600" />
                <CardTitle>Left Factoring</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-600">
                Detects common prefixes and factors them out, producing a cleaner grammar.
              </CardContent>
            </Card>
            <Card className="border-red-100">
              <CardHeader className="space-y-2">
                <Sigma className="h-6 w-6 text-red-600" />
                <CardTitle>Regex Tester</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-600">
                Test any regular expression against sample text with instant match highlighting. No flags, no code.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto grid items-center gap-10 px-6 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <Image
              src="/red-accent-tool-dashboard.png"
              alt="Tools page mockup"
              width={640}
              height={420}
              className="mx-auto aspect-[4/3] rounded-xl border border-gray-200 bg-white object-cover shadow-sm"
            />
          </div>
          <div className="order-1 md:order-2">
            <h3 className="text-2xl font-bold md:text-3xl">Designed for coursework and demos</h3>
            <p className="mt-4 text-gray-600">
              Uniform input format, precise algorithms, and clear outputs. Ideal for assignments, labs, and
              presentations where correctness and readability matter.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-red-500" />
                Space-separated token parsing with ε support
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-red-500" />
                Accurate FOLLOW with {"$"} end marker
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-red-500" />
                Indirect and immediate left recursion elimination
              </li>
            </ul>
            <div className="mt-8">
              <Link
                href="/tools"
                className="inline-flex h-11 items-center rounded-md bg-red-600 px-6 text-sm font-medium text-white shadow transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                Explore Tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-2xl font-bold md:text-3xl">Clear input format</h3>
              <p className="mt-4 text-gray-600">Enter productions line-by-line using the format:</p>
              <div className="mt-4 rounded-lg border border-gray-200 bg-white p-4 font-mono text-sm text-gray-800">
                {"S -> A a | b\nA -> A c | ε"}
              </div>
              <p className="mt-3 text-sm text-gray-600">
                Use spaces between symbols. Use {"ε"} or {"'epsilon'"} for epsilon.
              </p>
            </div>
            <div>
              <Image
                src="/first-follow-sets-table.png"
                alt="FIRST and FOLLOW table example"
                width={640}
                height={400}
                className="mx-auto aspect-[8/5] rounded-xl border border-gray-200 bg-white object-cover shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
