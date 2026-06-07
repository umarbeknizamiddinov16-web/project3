import Image from "next/image";
import { notFound } from "next/navigation";
import { getProperties } from "@/lib/sanity";

// 1. Эта функция собирает пути для статической генерации (SSG) на сервере
export async function generateStaticParams() {
  const properties = await getProperties();
  return properties.map((p) => ({
    slug: p.slug,
  }));
}

// 2. Эта функция динамически создает уникальные SEO мета-теги для каждого дома
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const properties = await getProperties();
  const item = properties.find((p) => p.slug === slug);

  if (!item) return { title: "Объект не найден" };

  return {
    title: `${item.title} | Купить недвижимость`,
    description: item.description,
    openGraph: {
      title: item.title,
      description: item.description,
      images: [{ url: item.imageUrl }],
    },
  };
}

// 3. Главный компонент страницы объекта
export default async function PropertyDetailPage({ params }) {
  const { slug } = await params;
  const properties = await getProperties();
  
  // Ищем нужный дом по его slug
  const item = properties.find((p) => p.slug === slug);

  // Если такого адреса в базе CMS нет — сразу отдаем красивую 404 страницу
  if (!item) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
        
        {/* Огромный оптимизированный баннер дома */}
        <div className="relative w-full h-[450px] bg-gray-100">
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            priority // Эта картинка — главный элемент страницы, грузим её мгновенно
            className="object-cover"
          />
        </div>

        {/* Контентная часть */}
        <div className="p-8 md:p-12">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-md">
              📍 {item.location}
            </span>
            <p className="text-3xl font-black text-gray-900">
              ${item.price.toLocaleString("ru-RU")}
            </p>
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-6">
            {item.title}
          </h1>

          <div className="border-t border-gray-100 pt-6">
            <h2 className="text-lg font-bold text-gray-800 mb-3">Описание объекта</h2>
            <p className="text-gray-600 leading-relaxed text-md">
              {item.description}
            </p>
          </div>

          {/* Имитация коммерческой кнопки */}
          <button className="mt-8 w-full md:w-auto bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-3.5 rounded-xl transition">
            Оставить заявку на просмотр
          </button>
        </div>

      </div>
    </div>
  );
}
