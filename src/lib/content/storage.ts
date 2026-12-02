// Content type definitions for L-ARC Admin CMS
// Note: Data persistence is handled via API routes; this file defines the types and exports

export interface PageContent {
  id: string
  title: string
  slug: string
  metadata: {
    title: string
    description: string
    keywords?: string[]
  }
  sections: SectionContent[]
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

export interface SectionContent {
  id: string
  type: "hero" | "platform-intro" | "featured-services" | "learning-categories" | "popular-topics" | "benefits" | "how-it-works" | "app-preview" | "events" | "stats" | "testimonials" | "resources" | "cta" | "announcement-bar"
  title: string
  variant: "light" | "soft" | "dark"
  padding: "none" | "sm" | "md" | "lg" | "xl"
  published: boolean
  data: Record<string, any>
}

export interface SEOConfig {
  title: string
  description: string
  keywords: string[]
  openGraph: {
    title: string
    description: string
    images?: string[]
    url?: string
    type?: string
  }
  twitter: {
    card: string
    title: string
    description: string
    image?: string
  }
}

export interface ContentState {
  pages: Record<string, PageContent>
  seo: Record<string, SEOConfig>
}

// Section type order (used for default homepage content)
export const SECTION_ORDER = [
  "announcement-bar",
  "hero",
  "platform-intro",
  "featured-services",
  "learning-categories",
  "popular-topics",
  "benefits",
  "how-it-works",
  "app-preview",
  "events",
  "stats",
  "testimonials",
  "resources",
  "cta",
] as const

export type SectionType = typeof SECTION_ORDER[number]

// Default homepage content structure
export const defaultHomepage: PageContent = {
  id: "home",
  title: "L-ARC Home",
  slug: "/",
  metadata: {
    title: "L-ARC | Learn, Build, Grow",
    description:
      "L-ARC is a modern learning platform offering online courses, live classes, workshops, hackathons, coding sandbox, AI doubt assistance, mentorship and certificates.",
    keywords: ["learning", "education", "online courses", "programming", "design", "AI"],
  },
  sections: (() => {
    const result: SectionContent[] = []
    SECTION_ORDER.forEach((sectionType, i) => {
      result.push({
        id: `section-${i}`,
        type: sectionType,
        title: "",
        variant: i % 2 === 0 ? "light" : "soft",
        padding: "lg",
        published: true,
        data: {},
      })
    })
    return result
  })(),
  isPublished: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

// Content management functions
export function getPage(slug: string): PageContent | null {
  // In a real implementation, this would fetch from a data store
  // For now, return the default homepage
  if (slug === "/") return defaultHomepage
  return null
}

export function getAllPages(): PageContent[] {
  return [defaultHomepage]
}

export function getSEO(slug: string): SEOConfig | null {
  // In a real implementation, this would fetch from a data store
  if (slug === "/") {
    return {
      title: "L-ARC | Learn, Build, Grow",
      description:
        "L-ARC is a modern learning platform offering online courses, live classes, workshops, hackathons, coding sandbox, AI doubt assistance, mentorship and certificates.",
      keywords: ["learning", "education", "online courses", "programming", "design", "AI"],
      openGraph: {
        title: "L-ARC | Learn, Build, Grow",
        description:
          "L-ARC is a modern learning platform offering online courses, live classes, workshops, hackathons, coding sandbox, AI doubt assistance, mentorship and certificates.",
      },
      twitter: {
        card: "summary_large_image",
        title: "L-ARC | Learn, Build, Grow",
        description:
          "L-ARC is a modern learning platform offering online courses, live classes, workshops, hackathons, coding sandbox, AI doubt assistance, mentorship and certificates.",
      },
    }
  }
  return null
}

export function updatePage(content: PageContent): void {
  // Implementation for updating page content
}

export function updateSEO(slug: string, config: SEOConfig): void {
  // Implementation for updating SEO config
}

export function togglePublish(slug: string): void {
  // Implementation for toggling publish status
}

export function addSection(pageId: string, section: SectionContent): void {
  // Implementation for adding a section
}

export function removeSection(pageId: string, sectionId: string): void {
  // Implementation for removing a section
}

export function initializeContent(): void {
  // Implementation for initializing content
}
