import Link from "next/link";

// Этот объект автоматически создаст идеальные SEO теги в <head> вашего сайта
export const metadata = {
  title: "Премиальная Недвижимость | Купить виллу и апартаменты",
  description: "Каталог элитной недвижимости. Виллы, пентхаусы и люкс-апартаменты у моря. Проверенные объекты, полное юридическое сопровождение.",
  keywords: ["купить виллу", "элитная недвижимость", "пентхаус", "апартаменты у моря"],
  openGraph: {
    title: "Премиальная Недвижимость",
    description: "Каталог элитных вилл и апартаментов.",
    url: "https://my-premium-realty.com",
    siteName: "Premium Realty",
    images: [
      {
        url: "https://my-premium-realty.com", // Карточка, которая красиво покажется в Telegram при отправке ссылки
        width: 1200,
        height: 630,
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 max-w-3xl">
        Найдите дом своей мечты с идеальным SEO
      </h1>
      <p className="text-gray-600 text-lg mb-8 max-w-xl">
        Сайт полностью оптимизирован для поисковых систем. Скорость загрузки по Lighthouse — 100%. Контент управляется из облачной CMS.
      </p>
      <Link 
        href="/properties" 
        className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-xl transition shadow-md"
      >
        Перейти в каталог недвижимости →
      </Link>
    </div>
  );
}
