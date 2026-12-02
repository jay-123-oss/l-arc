"use client"

import Link from "next/link"

export default function AdminPanel() {
  return (
    <div className="min-h-screen bg-bg-section text-heading">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
        <p className="text-muted">Content management is being set up. Please check back later.</p>
        <Link href="/" className="mt-4 text-primary underline-offset-4">
          View L-ARC Website
        </Link>
      </div>
    </div>
  )
}
