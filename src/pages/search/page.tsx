"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (query.length > 2) {
      setIsLoading(true)
      setTimeout(() => {
        const mockResults = [
          { title: "Course: " + query, type: "course", href: "/courses" },
          { title: "Topic: " + query, type: "topic", href: "/courses/subjects" },
        ].filter((r) => r.title.toLowerCase().includes(query.toLowerCase()))
        setResults(mockResults)
        setIsLoading(false)
      }, 500)
    } else {
      setResults([])
    }
  }, [query])

  return (
    <div className="min-h-screen bg-bg-section text-heading p-6">
      <nav className="border-b border-border/40 bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white font-bold">
              L-ARC
            </div>
            <span className="text-lg font-bold tracking-tight">L-ARC</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => window.history.back()}>
            Back Home
          </Button>
        </div>
      </nav>

      <main className="p-6 max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Search Results</h1>

        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search courses, instructors, or topics..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={isLoading}
              className="w-full rounded border p-3 pl-10 text-lg focus-ring:outline-none focus-ring:ring-2 focus-ring:ring-primary"
              aria-label="Search courses and instructors"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M21 21l-5.3-5.3a.995.995 0 0 0-1.41 0L10 13.5 18.3 3.7a.995.995 0 1 0-1.41-1.41z" />
            </svg>
          </div>
        </div>

        {isLoading && <p className="text-muted">Searching...</p>}

        {results.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {results.map((result, index) => (
              <div
                key={index}
                className="p-4 rounded bg-white border border-border hover:bg-bg-soft transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-primary-light flex items-center justify-center text-primary">
                    <span className="text-lg">{result.type.charAt(0).toUpperCase()}</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-heading">{result.title}</h3>
                    <p className="text-sm text-muted">{result.type}</p>
                  </div>
                </div>
                <Link
                  href={result.href}
                  className="mt-2 inline-block text-primary underline-offset-4 hover:underline"
                >
                  View Results
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted text-center py-8">
            No results found. Try a different search term.
          </p>
        )}
      </main>
    </div>
  )
}
