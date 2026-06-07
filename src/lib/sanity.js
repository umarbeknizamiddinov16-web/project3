import { createClient } from "@sanity/client";

export const sanityClient = createClient({
  // Зашиваем чистую латинскую строку без спецсимволов
  projectId: "mockid123", 
  dataset: "production",
  apiVersion: "2026-06-06", 
  useCdn: true, 
});

export async function getProperties() {
  // Мы сразу возвращаем готовый массив с объектами, минуя запросы к сети во время билда
  return [
    {
      title: "Современная Вилла Alpha у моря",
      slug: "villa-alpha",
      price: 1250000,
      location: "Майами, США",
      description: "Роскошная вилла с панорамными окнами, собственным бассейном и прямым выходом к песчаному пляжу океана.",
      imageUrl: "https://unsplash.com",
      isPriority: true
    },
    {
      title: "Пентхаус Sky Lounge в центре",
      slug: "penthouse-sky",
      price: 890000,
      location: "Дубай, ОАЭ",
      description: "Двухуровневый пентхаус на 45 этаже небоскреба. Система умный дом, терраса с джакузи и видом на город.",
      imageUrl: "https://unsplash.com",
      isPriority: false
    }
  ];
}
