"use client"; // Обязательно сверху, так как мы используем клики и состояние

import { useState } from "react";
import Image from "next/image";

export default function PropertyCard({ item }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Функция, которая срабатывает при нажатии на кнопку
  const handleRequest = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Имитируем отправку данных на сервер (задержка 1.5 секунды)
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Выводим данные в консоль VS Code / Браузера для проверки
      console.log("Заявка успешно создана для объекта:", {
        id: item.id,
        title: item.title,
        timestamp: new Date().toISOString()
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error("Ошибка при отправке заявки:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border border-slate-800 bg-[#111827] rounded-2xl overflow-hidden shadow-xl p-4">
      {/* Картинка объекта с Unsplash */}
      <div className="relative w-full h-64 bg-gray-900 rounded-xl overflow-hidden mb-4">
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Информация об объекте */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-white">{item.title}</h3>
        <p className="text-indigo-400 font-semibold mt-1">{item.price}</p>
      </div>

      {/* Интерактивная Кнопка заявки */}
      <button
        onClick={handleRequest}
        disabled={isSubmitting || isSubmitted}
        className={`w-full py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 ${
          isSubmitted
            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-default"
            : isSubmitting
            ? "bg-indigo-600/50 text-slate-300 cursor-wait"
            : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/10 active:scale-[0.98]"
        }`}
      >
        {isSubmitted ? "✅ Заявка оставлена!" : isSubmitting ? "⏳ Отправка..." : "🤝 Оставить заявку на просмотр"}
      </button>
    </div>
  );
}
