/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Включаем React Compiler для автоматической оптимизации компонентов */
  reactCompiler: true,

  /* Добавляем Unsplash в белый список для безопасной загрузки картинок */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '://unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'unsplash.com',
      },
    ],
  },
};

export default nextConfig;
