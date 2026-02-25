/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://coin-des-heros.fr",
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: "weekly",
  priority: 0.7,
  robotsTxtOptions: {
    additionalSitemaps: [],
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
  transform: async (config, path) => {
    // Higher priority for important pages
    const priorities = {
      "/": 1.0,
      "/passionnes": 0.9,
      "/professionnels": 0.8,
      "/import-export": 0.8,
      "/a-propos": 0.7,
      "/blog": 0.8,
    };

    return {
      loc: path,
      changefreq: path.startsWith("/blog/") ? "monthly" : config.changefreq,
      priority: priorities[path] || config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
};
