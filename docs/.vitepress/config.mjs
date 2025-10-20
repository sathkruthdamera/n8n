import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "N8N Workflow Documentation",
  description: "A VitePress Site for N8N Workflow Documentation",
  themeConfig: {
    sidebar: [
      { text: "ai-agent-development", link: "/ai-agent-development" },
      { text: "api-endpoints", link: "/api-endpoints" },
      { text: "business-process-automation", link: "/business-process-automation" },
      { text: "category-structure", link: "/category-structure" },
      { text: "cloud-storage-file-management", link: "/cloud-storage-file-management" },
      { text: "communication-messaging", link: "/communication-messaging" },
      { text: "creative-content-video-automation", link: "/creative-content-video-automation" },
      { text: "creative-design-automation", link: "/creative-design-automation" },
      { text: "crm-sales", link: "/crm-sales" },
      { text: "data-processing-analysis", link: "/data-processing-analysis" },
      { text: "e-commerce-retail", link: "/e-commerce-retail" },
      { text: "financial-accounting", link: "/financial-accounting" },
      { text: "marketing-advertising-automation", link: "/marketing-advertising-automation" },
      { text: "project-management", link: "/project-management" },
      { text: "scraping-methodology", link: "/scraping-methodology" },
      { text: "social-media-management", link: "/social-media-management" },
      { text: "technical-infrastructure-devops", link: "/technical-infrastructure-devops" },
      { text: "troubleshooting", link: "/troubleshooting" },
      { text: "uncategorized", link: "/uncategorized" },
      { text: "web-scraping-data-extraction", link: "/web-scraping-data-extraction" },    ]
  }
})
