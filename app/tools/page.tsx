"use client"

import { useMemo, useState } from "react"
import Navbar from "@/components/nav"
import Footer from "@/components/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import {
  parseGrammar,
  computeFirstFollow,
  eliminateLeftRecursion,
  leftFactorGrammar,
  stringifyGrammar,
  type GrammarParseResult,
} from "@/lib/cfg"

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <section className="container mx-auto px-6 py-10 md:py-12">
        <div className="mb-6">
          <h1 className="text-3xl font-bold md:text-4xl">Tools</h1>
          <p className="mt-2 text-gray-600">Work with CFGs and Regular Expressions in one place.</p>
        </div>
        <Card className="border-red-100">
          <CardContent className="pt-6">
            <Tabs defaultValue="first-follow" className="w-full">
              <TabsList className="flex flex-wrap gap-2 bg-red-50">
                <TabsTrigger
                  value="first-follow"
                  className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
                >
                  FIRST & FOLLOW
                </TabsTrigger>
                <TabsTrigger
                  value="left-recursion"
                  className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
                >
                  Left Recursion
                </TabsTrigger>
                <TabsTrigger
                  value="left-factoring"
                  className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
                >
                  Left Factoring
                </TabsTrigger>
                <TabsTrigger value="regex" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
                  Regular Expression
                </TabsTrigger>
              </TabsList>

              <TabsContent value="first-follow" className="mt-6">
                <FirstFollowTool />
              </TabsContent>

              <TabsContent value="left-recursion" className="mt-6">
                <LeftRecursionTool />
              </TabsContent>

              <TabsContent value="left-factoring" className="mt-6">
                <LeftFactoringTool />
              </TabsContent>

              <TabsContent value="regex" className="mt-6">
                <RegexTool />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </section>
      <Footer />
    </main>
  )
}

function FirstFollowTool() {
  const [text, setText] = useState<string>(["S -> A a | b", "A -> A c | ε"].join("\n"))
  const [result, setResult] = useState<{
    parse?: GrammarParseResult
    ff?: ReturnType<typeof computeFirstFollow>
    error?: string
  }>({})

  const onCompute = () => {
    try {
      const parse = parseGrammar(text)
      if (parse.errors.length > 0) {
        setResult({ error: parse.errors.join("\n") })
        return
      }
      const ff = computeFirstFollow(parse.grammar, parse.startSymbol)
      setResult({ parse, ff, error: undefined })
    } catch (e: any) {
      setResult({ error: e?.message ?? "Unable to compute FIRST/FOLLOW." })
    }
  }

  const nonterminals = useMemo(() => {
    return result.parse?.nonterminals ?? []
  }, [result.parse])

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-800">Grammar Input</label>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            className="resize-y"
            placeholder={"S -> A a | b\nA -> A c | ε"}
          />
          <p className="mt-2 text-xs text-gray-600">
            Format: one production per line, e.g. {"A -> a B | ε"}. Use spaces between symbols. Use {"ε"} or "epsilon"
            for epsilon.
          </p>
        </div>
        <div className="flex gap-3">
          <Button onClick={onCompute} className="bg-red-600 text-white hover:bg-red-700">
            Compute FIRST/FOLLOW
          </Button>
        </div>
        {result.error && (
          <Alert variant="destructive">
            <AlertTitle>Parse Error</AlertTitle>
            <AlertDescription className="whitespace-pre-wrap">{result.error}</AlertDescription>
          </Alert>
        )}
        {result.parse && !result.error && (
          <Card>
            <CardHeader>
              <CardTitle>Detected Symbols</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-gray-700">
              <div>
                Start Symbol: <span className="font-semibold">{result.parse.startSymbol}</span>
              </div>
              <div className="mt-2">
                Nonterminals: <span className="font-mono">{result.parse.nonterminals.join(", ")}</span>
              </div>
              <div className="mt-1">
                Terminals: <span className="font-mono">{result.parse.terminals.join(", ")}</span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="space-y-4">
        {result.ff && (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 bg-white">
              <thead className="bg-red-50">
                <tr>
                  <th className="border-b border-gray-200 px-4 py-2 text-left text-sm font-semibold text-gray-800">
                    Nonterminal
                  </th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left text-sm font-semibold text-gray-800">
                    FIRST
                  </th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left text-sm font-semibold text-gray-800">
                    FOLLOW
                  </th>
                </tr>
              </thead>
              <tbody>
                {nonterminals.map((A) => (
                  <tr key={A} className="odd:bg-white even:bg-gray-50">
                    <td className="border-b border-gray-200 px-4 py-2 font-mono">{A}</td>
                    <td className="border-b border-gray-200 px-4 py-2 font-mono">
                      {"{ "}
                      {Array.from(result.ff!.first[A] ?? []).join(", ") || "∅"}
                      {" }"}
                    </td>
                    <td className="border-b border-gray-200 px-4 py-2 font-mono">
                      {"{ "}
                      {Array.from(result.ff!.follow[A] ?? []).join(", ") || "∅"}
                      {" }"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-gray-600">
              Note: FOLLOW of the start symbol includes {"$"} (end marker) by definition.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function LeftRecursionTool() {
  const [text, setText] = useState<string>(["S -> A a | b", "A -> A c | d"].join("\n"))
  const [output, setOutput] = useState<{ transformed?: string; changed?: boolean; error?: string }>({})

  const onTransform = () => {
    try {
      const parse = parseGrammar(text)
      if (parse.errors.length > 0) {
        setOutput({ error: parse.errors.join("\n") })
        return
      }
      const { grammar: g2, changed } = eliminateLeftRecursion(parse.grammar)
      setOutput({ transformed: stringifyGrammar(g2), changed, error: undefined })
    } catch (e: any) {
      setOutput({ error: e?.message ?? "Unable to eliminate left recursion." })
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-800">Grammar Input</label>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            className="resize-y"
            placeholder={"S -> A a | b\nA -> A c | d"}
          />
          <p className="mt-2 text-xs text-gray-600">
            Format: one production per line. Supports indirect and immediate left recursion.
          </p>
        </div>
        <Button onClick={onTransform} className="bg-red-600 text-white hover:bg-red-700">
          Eliminate Left Recursion
        </Button>
      </div>
      <div>
        {output.error && (
          <Alert variant="destructive">
            <AlertTitle>Parse Error</AlertTitle>
            <AlertDescription className="whitespace-pre-wrap">{output.error}</AlertDescription>
          </Alert>
        )}
        {!output.error && output.transformed && (
          <Card>
            <CardHeader>
              <CardTitle>Result</CardTitle>
            </CardHeader>
            <CardContent>
              {output.changed ? (
                <pre className="whitespace-pre-wrap rounded-md border border-gray-200 bg-gray-50 p-3 text-sm text-gray-800">
                  {output.transformed}
                </pre>
              ) : (
                <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                  No left recursion detected.
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

function LeftFactoringTool() {
  const [text, setText] = useState<string>(["S -> a b c | a b d | e"].join("\n"))
  const [output, setOutput] = useState<{ transformed?: string; changed?: boolean; error?: string }>({})

  const onTransform = () => {
    try {
      const parse = parseGrammar(text)
      if (parse.errors.length > 0) {
        setOutput({ error: parse.errors.join("\n") })
        return
      }
      const { grammar: g2, changed } = leftFactorGrammar(parse.grammar)
      setOutput({ transformed: stringifyGrammar(g2), changed, error: undefined })
    } catch (e: any) {
      setOutput({ error: e?.message ?? "Unable to perform left factoring." })
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-800">Grammar Input</label>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            className="resize-y"
            placeholder={"S -> a b c | a b d | e"}
          />
          <p className="mt-2 text-xs text-gray-600">
            The tool detects common prefixes and introduces new nonterminals to factor them out.
          </p>
        </div>
        <Button onClick={onTransform} className="bg-red-600 text-white hover:bg-red-700">
          Apply Left Factoring
        </Button>
      </div>
      <div>
        {output.error && (
          <Alert variant="destructive">
            <AlertTitle>Parse Error</AlertTitle>
            <AlertDescription className="whitespace-pre-wrap">{output.error}</AlertDescription>
          </Alert>
        )}
        {!output.error && output.transformed && (
          <Card>
            <CardHeader>
              <CardTitle>Result</CardTitle>
            </CardHeader>
            <CardContent>
              {output.changed ? (
                <pre className="whitespace-pre-wrap rounded-md border border-gray-200 bg-gray-50 p-3 text-sm text-gray-800">
                  {output.transformed}
                </pre>
              ) : (
                <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                  No left factoring needed.
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

function RegexTool() {
  const [pattern, setPattern] = useState<string>("a(b|c)+")
  const [sample, setSample] = useState<string>("test abc abb acbc aXc")
  const [error, setError] = useState<string | undefined>(undefined)

  const matches = useMemo(() => {
    setError(undefined)
    try {
      const g = new RegExp(pattern, "g")
      const localMatches: { start: number; end: number; text: string }[] = []
      let m: RegExpExecArray | null
      while ((m = g.exec(sample)) !== null) {
        const start = m.index
        const text = m[0]
        const end = start + text.length
        localMatches.push({ start, end, text })
        if (text.length === 0) g.lastIndex++
      }
      return localMatches
    } catch (e: any) {
      setError(e?.message ?? "Invalid regular expression.")
      return []
    }
  }, [pattern, sample])

  const highlighted = useMemo(() => {
    if (!matches.length) return escapeHtml(sample)
    const parts: string[] = []
    let last = 0
    matches.forEach((mm) => {
      if (mm.start > last) parts.push(escapeHtml(sample.slice(last, mm.start)))
      parts.push(`<mark class="rounded bg-red-200/60 px-0.5">${escapeHtml(sample.slice(mm.start, mm.end))}</mark>`)
      last = mm.end
    })
    if (last < sample.length) parts.push(escapeHtml(sample.slice(last)))
    return parts.join("")
  }, [matches, sample])

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-800">Regular Expression</label>
          <Input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Enter regex pattern (no slashes, no flags)"
          />
          <p className="mt-2 text-xs text-gray-600">
            Enter pattern only (no {"/ /"} and no flags). Example: {"a(b|c)+"}
          </p>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-800">Sample Text</label>
          <Textarea
            value={sample}
            onChange={(e) => setSample(e.target.value)}
            rows={10}
            className="resize-y"
            placeholder="Paste text to test matches"
          />
        </div>
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Regex Error</AlertTitle>
            <AlertDescription className="whitespace-pre-wrap">{error}</AlertDescription>
          </Alert>
        )}
      </div>
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Highlighted Matches</CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className="prose max-w-none whitespace-pre-wrap break-words text-sm text-gray-900"
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
            <div className="mt-3 text-xs text-gray-600">
              Total matches: <span className="font-semibold">{matches.length}</span>
            </div>
          </CardContent>
        </Card>
        {!!matches.length && (
          <Card>
            <CardHeader>
              <CardTitle>Match List</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {matches.map((m, i) => (
                  <li
                    key={`${m.start}-${i}`}
                    className="flex items-center justify-between rounded border border-gray-200 bg-gray-50 px-3 py-2"
                  >
                    <span className="font-mono">{m.text}</span>
                    <span className="text-xs text-gray-600">
                      [{m.start}, {m.end})
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
}
