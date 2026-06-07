
import { getProperties } from "@/lib/sanity";
import PropertyCard from "@/components/property-card";

// Настройка для SEO: страница будет запрашивать свежие данные из CMS при каждом посещении
export const revalidate = 0; 

export const metadata = {
  title: "Каталог недвижимости | Премиум Апартаменты",
  description: "Актуальный список элитной недвижимости по всему миру. Свежие предложения от собственников.",
};

export default async function PropertiesPage() {
  // Получаем данные из CMS прямо на сервере
  const properties = await getProperties();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-3">
            Доступные объекты
          </h1>
          <p className="text-gray-500 text-md max-w-md mx-auto">
            Все объекты синхронизируются с нашей базой данных в Headless CMS в режиме реального времени.
          </p>
        </header>

        {/* Сетка из оптимизированных карточек */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((item) => (
            <PropertyCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
