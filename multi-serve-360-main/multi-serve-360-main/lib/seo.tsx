export const generateSitemap = () => {
  const baseUrl = "https://multiServe360.com"

  const routes = [
    {
      url: baseUrl,
      lastmod: new Date().toISOString().split("T")[0],
      priority: 1.0,
      changefreq: "weekly",
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastmod: new Date().toISOString().split("T")[0],
      priority: 0.5,
      changefreq: "monthly",
    },
    {
      url: `${baseUrl}/terms-conditions`,
      lastmod: new Date().toISOString().split("T")[0],
      priority: 0.5,
      changefreq: "monthly",
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastmod: new Date().toISOString().split("T")[0],
      priority: 0.5,
      changefreq: "monthly",
    },
  ]

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
    .map(
      (route) => `
  <url>
    <loc>${route.url}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>
  `,
    )
    .join("")}
</urlset>`
}
