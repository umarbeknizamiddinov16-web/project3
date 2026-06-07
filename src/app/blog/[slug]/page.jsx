import { notFound } from "next/navigation";

// Список наших статей (должен совпадать с тем, что на главной странице блога)
const articles = [
  {
    title: "Тренды дизайна интерьера в 2026 году",
    slug: "design-trends-2026",
    date: "06.06.2026",
    content: "В 2026 году премиальный дизайн интерьера окончательно уходит от холодного минимализма к теплому органическому стилю. Главными элементами становятся натуральный неотполированный мрамор, живые стены из растений и интеграция скрытых ИИ-ассистентов для управления климатом и освещением виллы...",
  },
  {
    title: "Как безопасно купить виллу в Дубае",
    slug: "how-to-buy-dubai",
    date: "01.06.2026",
    content: "Рынок недвижимости Дубая продолжает привлекать инвесторов. Однако для безопасной сделки необходимо строго соблюдать три правила: проверять регистрацию застройщика в DLD (Land Department), осуществлять все платежи исключительно через Escrow-счета и внимательно изучать форму Memorandum of Understanding (Form F)...",
  },
];

// Динамические мета-теги для SEO конкретной статьи
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = articles.find((a) => a.slug === slug);
  if (!post) return { title: "Статья не найдена" };
  return {
    title: `${post.title} | Блог Premium Realty`,
    description: post.content.substring(0, 150) + "...",
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = articles.find((a) => a.slug === slug);

  if (!post) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <article className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm">
        <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-md">
          {post.date}
        </span>
        <h1 className="text-2xl md:text-4xl font-black text-gray-900 mt-4 mb-6">
          {post.title}
        </h1>
        <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
          {post.content}
        </p>
      </article>
    </div>
  );
}
