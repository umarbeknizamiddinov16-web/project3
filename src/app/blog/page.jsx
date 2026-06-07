import Link from "next/link";

export const metadata = {
  title: "Блог о недвижимости | Тренды дизайна и архитектуры",
  description: "Полезные статьи, советы экспертов и гиды по покупке премиальной недвижимости по всему миру.",
};

export default function BlogPage() {
  // Список наших статей
  const articles = [
    {
      title: "Тренды дизайна интерьера в 2026 году",
      slug: "design-trends-2026",
      date: "06.06.2026",
      excerpt: "Разбираем главные стили, экологичные материалы и технологии умного дома, которые изменят наши виллы.",
    },
    {
      title: "Как безопасно купить виллу в Дубае",
      slug: "how-to-buy-dubai",
      date: "01.06.2026",
      excerpt: "Полный пошаговый гид по юридическому оформлению элитной недвижимости, налогам и скрытым комиссиям.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-3">
            Блог и аналитика
          </h1>
          <p className="text-gray-500 text-md">
            Свежие статьи и обзоры рынка недвижимости от наших ведущих экспертов.
          </p>
        </header>

        {/* Сетка статей */}
        <div className="space-y-6">
          {articles.map((post) => (
            <article key={post.slug} className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                {post.date}
              </span>
              <h2 className="text-xl font-bold text-gray-900 mt-3 mb-2 hover:text-emerald-600 transition">
                {post.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {post.excerpt}
              </p>
              <span className="text-sm font-semibold text-gray-900 underline cursor-not-allowed">
                Читать статью →
              </span>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
