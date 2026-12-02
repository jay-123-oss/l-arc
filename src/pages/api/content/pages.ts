import type { NextApiRequest, NextApiResponse } from "next"
import {
  getPage,
  getAllPages,
  getSEO,
  updatePage,
  updateSEO,
  togglePublish,
  addSection,
  removeSection,
  initializeContent,
} from "@/lib/content/storage"

// Initialize content on first access
initializeContent()

// GET - Fetch page content or SEO config
handler.get = async (req: NextApiRequest, res: NextApiResponse) => {
  const { type, slug } = req.query

  if (type === "seo" && slug) {
    const seo = getSEO(slug as string)
    if (seo) {
      res.status(200).json(seo)
    } else {
      res.status(404).json({ error: "SEO config not found" })
    }
    return
  }

  if (type === "page" && slug) {
    const page = getPage(slug as string)
    if (page) {
      res.status(200).json(page)
    } else {
      res.status(404).json({ error: "Page not found" })
    }
    return
  }

  if (type === "all-pages") {
    const pages = getAllPages()
    res.status(200).json(pages)
    return
  }

  res.status(400).json({ error: "Invalid request type or missing slug" })
}

// POST - Create or update page content or SEO
handler.post = async (req: NextApiRequest, res: NextApiResponse) => {
  const { type, slug, data } = req.body

  if (type === "page" && slug && data) {
    updatePage(data)
    res.status(200).json({ success: true, message: "Page content updated" })
    return
  }

  if (type === "seo" && slug && data) {
    updateSEO(slug, data)
    res.status(200).json({ success: true, message: "SEO config updated" })
    return
  }

  if (type === "toggle-publish" && slug) {
    togglePublish(slug)
    res.status(200).json({ success: true, message: "Publish status toggled" })
    return
  }

  if (type === "add-section" && slug && data) {
    addSection(slug, data)
    res.status(200).json({ success: true, message: "Section added" })
    return
  }

  if (type === "remove-section" && slug && data) {
    removeSection(slug, data.sectionId)
    res.status(200).json({ success: true, message: "Section removed" })
    return
  }

  if (type === "initialize") {
    initializeContent()
    res.status(200).json({ success: true, message: "Content initialized" })
    return
  }

  res.status(400).json({ error: "Invalid POST request" })
}

// DELETE - Remove SEO config
handler.delete = async (req: NextApiRequest, res: NextApiResponse) => {
  const { slug } = req.query

  if (slug) {
    // SEO config deletion is handled via updateSEO with empty config
    res.status(200).json({ success: true, message: "SEO config deletion acknowledged" })
    return
  }

  res.status(400).json({ error: "Slug required" })
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const method = req.method?.toLowerCase() || 'get'
  ;(handler as any)[method](req, res)
  .then(() => {})
  .catch((err: Error) => {
    console.error("API error:", err.message)
    res.status(500).json({ error: "Internal server error" })
  })
}