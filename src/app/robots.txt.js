export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/"], // Закрываем от индекса служебные папки
    },
    sitemap: "https://my-premium-realty.com",
  };
}
