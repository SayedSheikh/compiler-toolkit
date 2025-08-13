export const EPSILON = "ε"

export type Grammar = Record<string, string[][]>

export interface GrammarParseResult {
  grammar: Grammar
  nonterminals: string[]
  terminals: string[]
  startSymbol: string
  errors: string[]
}

export function parseGrammar(text: string): GrammarParseResult {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
  const errors: string[] = []
  const grammar: Grammar = {}
  const lhsOrder: string[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const arrowIdx = line.indexOf("->") !== -1 ? line.indexOf("->") : line.indexOf("→")
    if (arrowIdx === -1) {
      errors.push(`Line ${i + 1}: missing '->'`)
      continue
    }
    const lhs = line.slice(0, arrowIdx).trim()
    const rhs = line.slice(arrowIdx + 2).trim()
    if (!lhs) {
      errors.push(`Line ${i + 1}: missing LHS`)
      continue
    }
    if (!rhs) {
      errors.push(`Line ${i + 1}: missing RHS for ${lhs}`)
      continue
    }
    if (!grammar[lhs]) {
      grammar[lhs] = []
      lhsOrder.push(lhs)
    }
    const alts = rhs.split("|")
    for (const alt of alts) {
      const raw = alt.trim()
      if (raw.length === 0) {
        grammar[lhs].push([]) // epsilon
        continue
      }
      const tokens = raw.split(/\s+/).map((t) => (t === "epsilon" ? EPSILON : t))
      if (tokens.length === 1 && tokens[0] === EPSILON) {
        grammar[lhs].push([])
      } else {
        grammar[lhs].push(tokens)
      }
    }
  }

  const nonterminals = lhsOrder
  const ntSet = new Set(nonterminals)
  const terminalsSet = new Set<string>()
  Object.entries(grammar).forEach(([A, prods]) => {
    for (const rhs of prods) {
      for (const sym of rhs) {
        if (sym === EPSILON) continue
        if (!ntSet.has(sym)) terminalsSet.add(sym)
      }
    }
  })
  terminalsSet.delete(EPSILON)

  return {
    grammar,
    nonterminals,
    terminals: Array.from(terminalsSet),
    startSymbol: nonterminals[0] ?? "",
    errors,
  }
}

export function computeFirstFollow(
  grammar: Grammar,
  startSymbol?: string,
): {
  first: Record<string, Set<string>>
  follow: Record<string, Set<string>>
} {
  const nonterminals = Object.keys(grammar)
  const ntSet = new Set(nonterminals)
  const first: Record<string, Set<string>> = {}
  const follow: Record<string, Set<string>> = {}

  for (const A of nonterminals) {
    first[A] = new Set()
    follow[A] = new Set()
  }
  const S = startSymbol && grammar[startSymbol] ? startSymbol : nonterminals[0]
  if (S) follow[S].add("$")

  let changed = true
  while (changed) {
    changed = false
    for (const A of nonterminals) {
      for (const rhs of grammar[A]) {
        if (rhs.length === 0) {
          if (!first[A].has(EPSILON)) {
            first[A].add(EPSILON)
            changed = true
          }
          continue
        }
        let derivesEmptySoFar = true
        for (let i = 0; i < rhs.length; i++) {
          const X = rhs[i]
          if (!ntSet.has(X)) {
            if (!first[A].has(X)) {
              first[A].add(X)
              changed = true
            }
            derivesEmptySoFar = false
            break
          } else {
            for (const t of first[X]) {
              if (t !== EPSILON && !first[A].has(t)) {
                first[A].add(t)
                changed = true
              }
            }
            if (!first[X].has(EPSILON)) {
              derivesEmptySoFar = false
              break
            }
          }
        }
        if (derivesEmptySoFar) {
          if (!first[A].has(EPSILON)) {
            first[A].add(EPSILON)
            changed = true
          }
        }
      }
    }
  }

  let changedF = true
  while (changedF) {
    changedF = false
    for (const A of nonterminals) {
      for (const rhs of grammar[A]) {
        for (let i = 0; i < rhs.length; i++) {
          const B = rhs[i]
          if (!ntSet.has(B)) continue
          const beta = rhs.slice(i + 1)
          const firstBeta = firstOfSequence(beta, first, ntSet)
          for (const t of firstBeta) {
            if (t !== EPSILON && !follow[B].has(t)) {
              follow[B].add(t)
              changedF = true
            }
          }
          if (beta.length === 0 || firstBeta.has(EPSILON)) {
            for (const t of follow[A]) {
              if (!follow[B].has(t)) {
                follow[B].add(t)
                changedF = true
              }
            }
          }
        }
      }
    }
  }

  return { first, follow }
}

function firstOfSequence(seq: string[], first: Record<string, Set<string>>, ntSet: Set<string>): Set<string> {
  const out = new Set<string>()
  if (seq.length === 0) {
    out.add(EPSILON)
    return out
  }
  for (let i = 0; i < seq.length; i++) {
    const X = seq[i]
    if (!ntSet.has(X)) {
      out.add(X)
      return out
    }
    for (const t of first[X]) {
      if (t !== EPSILON) out.add(t)
    }
    if (!first[X].has(EPSILON)) {
      return out
    }
  }
  out.add(EPSILON)
  return out
}

export function eliminateLeftRecursion(grammar: Grammar): { grammar: Grammar; changed: boolean } {
  const nonterminals = Object.keys(grammar)
  const G: Grammar = deepCloneGrammar(grammar)
  let changed = false

  for (let i = 0; i < nonterminals.length; i++) {
    const Ai = nonterminals[i]
    for (let j = 0; j < i; j++) {
      const Aj = nonterminals[j]
      const newProds: string[][] = []
      for (const rhs of G[Ai]) {
        if (rhs[0] === Aj) {
          changed = true
          const gamma = rhs.slice(1)
          for (const delta of G[Aj]) {
            newProds.push([...delta, ...gamma])
          }
        } else {
          newProds.push(rhs)
        }
      }
      G[Ai] = newProds
    }

    const alpha: string[][] = []
    const beta: string[][] = []
    for (const rhs of G[Ai]) {
      if (rhs[0] === Ai) alpha.push(rhs.slice(1))
      else beta.push(rhs)
    }
    if (alpha.length > 0) {
      changed = true
      const AiPrime = freshNonterminal(G, Ai)
      G[AiPrime] = []
      G[Ai] = beta.map((b) => [...b, AiPrime])
      for (const a of alpha) {
        G[AiPrime].push([...a, AiPrime])
      }
      G[AiPrime].push([])
    }
  }

  return { grammar: G, changed }
}

export function leftFactorGrammar(grammar: Grammar): { grammar: Grammar; changed: boolean } {
  const G: Grammar = deepCloneGrammar(grammar)
  let changed = false
  let keepGoing = true

  while (keepGoing) {
    keepGoing = false
    for (const A of Object.keys(G)) {
      const prods = G[A]
      const groups = new Map<string, string[][]>()
      for (const rhs of prods) {
        const key = rhs[0] ?? "__EPS__"
        if (!groups.has(key)) groups.set(key, [])
        groups.get(key)!.push(rhs)
      }
      for (const [, group] of groups) {
        if (group.length <= 1) continue
        const lcp = longestCommonPrefix(group)
        if (lcp.length === 0) continue
        const Aprime = freshNonterminal(G, A)
        changed = true
        keepGoing = true

        const others = prods.filter((r) => !group.includes(r))
        const newA: string[][] = [...others, [...lcp, Aprime]]
        const newAprime: string[][] = []
        for (const rhs of group) {
          const suffix = rhs.slice(lcp.length)
          if (suffix.length === 0) newAprime.push([])
          else newAprime.push(suffix)
        }
        G[A] = newA
        G[Aprime] = newAprime
        break
      }
    }
  }

  return { grammar: G, changed }
}

export function stringifyGrammar(grammar: Grammar): string {
  const order = Object.keys(grammar)
  return order
    .map((A) => {
      const alts = grammar[A].map((rhs) => (rhs.length === 0 ? EPSILON : rhs.join(" "))).join(" | ")
      return `${A} -> ${alts}`
    })
    .join("\n")
}

function deepCloneGrammar(g: Grammar): Grammar {
  const out: Grammar = {}
  for (const k of Object.keys(g)) {
    out[k] = g[k].map((rhs) => rhs.slice())
  }
  return out
}

function freshNonterminal(grammar: Grammar, base: string): string {
  let idx = 1
  let candidate = `${base}'${idx}`
  while (grammar[candidate]) {
    idx++
    candidate = `${base}'${idx}`
  }
  return candidate
}

function longestCommonPrefix(seqs: string[][]): string[] {
  if (seqs.length === 0) return []
  let prefix = seqs[0].slice()
  for (let i = 1; i < seqs.length; i++) {
    const s = seqs[i]
    let j = 0
    while (j < prefix.length && j < s.length && prefix[j] === s[j]) j++
    prefix = prefix.slice(0, j)
    if (prefix.length === 0) break
  }
  return prefix
}
