import path from "path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import fs from "fs"
import type { Plugin } from "vite"
import { caseStudies } from "./src/data/case-studies"

const SITE = "https://rizlan.me"

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

/**
 * GitHub Pages only serves files, so each case study gets its own copy of the
 * built index.html at /projects/<slug>/index.html, with its own title, description
 * and share preview. Also writes 404.html (same app) and sitemap.xml.
 */
const pages = (): Plugin => ({
  name: "case-study-pages",
  apply: "build",
  closeBundle() {
    const dist = path.resolve(__dirname, "dist")
    const html = fs.readFileSync(path.join(dist, "index.html"), "utf8")

    for (const study of caseStudies) {
      const title = escape(`${study.title} | Case study | Riflan Mohamed`)
      const description = escape(study.summary)
      const url = `${SITE}/projects/${study.slug}/`
      const cover = study.screenshots.find((s) => s.kind === "desktop")
      const head = [
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:type" content="article" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta property="og:url" content="${url}" />`,
        cover ? `<meta property="og:image" content="${SITE}/projects/${study.slug}/${cover.file}" />` : "",
        `<meta name="twitter:card" content="summary_large_image" />`,
      ].join("\n    ")
      const page = html
        .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
        .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
        .replace("</head>", `  ${head}\n  </head>`)
      fs.mkdirSync(path.join(dist, "projects", study.slug), { recursive: true })
      fs.writeFileSync(path.join(dist, "projects", study.slug, "index.html"), page)
    }

    fs.writeFileSync(path.join(dist, "404.html"), html)
    const urls = ["/", ...caseStudies.map((s) => `/projects/${s.slug}/`)]
    fs.writeFileSync(
      path.join(dist, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
        .join("\n")}\n</urlset>\n`,
    )
  },
})

export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), pages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined
          if (id.includes("/framer-motion/") || id.includes("/motion-")) return "motion"
          if (id.includes("/react/") || id.includes("/react-dom/")) return "react-vendor"
          return undefined
        },
      },
    },

    chunkSizeWarningLimit: 1200,
  },
})
