/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://kazipay.co.ke",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "monthly",
  priority: 0.7,
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
    additionalSitemaps: [],
  },
  transform: async (config, path) => {
    let priority = 0.7;
    let changefreq = "monthly";

    if (path === "/") { priority = 1.0; changefreq = "weekly"; }
    else if (path === "/salaries") { priority = 0.9; changefreq = "weekly"; }
    else if (path === "/calculator") { priority = 0.9; changefreq = "monthly"; }
    else if (path === "/explore") { priority = 0.85; changefreq = "monthly"; }
    else if (path === "/compare") { priority = 0.85; changefreq = "monthly"; }
    else if (path === "/county") { priority = 0.88; changefreq = "monthly"; }
    else if (path.startsWith("/salaries/")) { priority = 0.8; changefreq = "monthly"; }
    else if (path.startsWith("/county/")) { priority = 0.75; changefreq = "monthly"; }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: new Date().toISOString(),
    };
  },
};
