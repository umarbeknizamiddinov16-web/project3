// Обязательно добавляем слово default, чтобы Next.js мог правильно прочитать карту сайта!
export default async function sitemap() {
  const baseUrl = "https://my-premium-realty.com";

  // Список адресов наших объектов недвижимости для индексации
  const mockProperties = ["villa-alpha", "penthouse-sky"];

  // 1. Статические разделы сайта
  const staticRoutes = ["", "/properties"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily",
    priority: route === "" ? 1.0 : 0.8,
  }));

  // 2. Динамические страницы объектов недвижимости
  const dynamicRoutes = mockProperties.map((slug) => ({
    url: `${baseUrl}/properties/${slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
