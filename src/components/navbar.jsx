import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-black tracking-tight text-gray-900">
          🏡 <span className="text-emerald-600">PREMIUM</span> REALTY
        </Link>
        <div className="flex gap-6 font-medium text-sm text-gray-600">
          <Link href="/" className="hover:text-emerald-600 transition">Главная</Link>
          <Link href="/properties" className="hover:text-emerald-600 transition">Каталог</Link>
          <Link href="/blog" className="hover:text-emerald-600 transition">Блог</Link>
        </div>
      </div>
    </nav>
  );
}
