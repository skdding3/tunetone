import Image from "next/image";

// 샘플 상품 데이터
const newProducts = [
  {
    id: 1,
    name: "Arden Wool Long Coat(2 color)",
    price: 139000,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop",
    colors: ["#545353", "#000000"],
  },
  {
    id: 2,
    name: "Lumin Off-Shoulder Knit",
    price: 42000,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop",
    colors: ["#C7C7C7"],
  },
  {
    id: 3,
    name: "Vellum Shirring Top(기모, 4 color)",
    price: 31800,
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&h=500&fit=crop",
    colors: ["#574C4C", "#808080", "#424242", "#000000"],
  },
  {
    id: 4,
    name: "Mariette Knit Skirt Pants(3 color)",
    price: 56000,
    image: "https://images.unsplash.com/photo-1594633312688-9c769af9b3ce?w=400&h=500&fit=crop",
    colors: ["#6B6B6B", "#2E2E2E", "#000000"],
  },
];

const bestProducts = [
  {
    id: 5,
    name: "[*주문 폭주] Tundra Fur Hood Zip-Up(2 color)",
    price: 74000,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
    colors: ["#BFBFBF", "#000000"],
  },
  {
    id: 6,
    name: "[*주문 폭주] Vellin Fur Padded Jacket (2 color)",
    price: 109000,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
    colors: ["#857663", "#4D4C4C"],
  },
  {
    id: 7,
    name: "Forge Leather Padded Jumper(4온스, 2 color)",
    price: 120000,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
    colors: ["#5C462C", "#000000"],
  },
  {
    id: 8,
    name: "[*1000장 이상 누적 판매] Vesper Fur Hood Zip-Up(기모, 2 color)",
    price: 33000,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
    colors: ["#4A4A4A", "#000000"],
  },
];

// 상품 카드 컴포넌트
function ProductCard({ product }: { product: typeof newProducts[0] }) {
  return (
    <a href="#" className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
      </div>
      <div className="mt-3 space-y-2">
        <h3 className="text-sm font-medium leading-tight text-gray-900 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-base font-semibold text-gray-900">
          {product.price.toLocaleString()}원
        </p>
        <div className="flex gap-1.5">
          {product.colors.map((color, idx) => (
            <div
              key={idx}
              className="h-4 w-4 rounded-full border border-gray-300"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* 헤더 */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        {/* 상단 배너 */}
        <div className="bg-black px-4 py-2 text-center text-xs text-white">
          <a href="#" className="hover:underline">
            NEW ITEMS 5% SALE FOR 3 DAYS
          </a>
        </div>

        {/* 메인 헤더 */}
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <a href="/" className="flex items-center">
              <Image
                src="/tunetone-logo.svg"
                alt="TuneTone"
                width={120}
                height={48}
                priority
                className="h-8 w-auto"
              />
            </a>
            <div className="flex items-center gap-4">
              <button className="text-gray-700">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
              <button className="relative text-gray-700">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-xs text-white">
                  0
                </span>
              </button>
              <button className="text-gray-700">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* 네비게이션 */}
        <nav className="border-t border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex items-center justify-between overflow-x-auto py-3">
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-700 hover:text-black"
              >
                SHOP
              </a>
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-700 hover:text-black"
              >
                COMMUNITY
              </a>
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-700 hover:text-black"
              >
                LOGIN
              </a>
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-700 hover:text-black"
              >
                JOIN
              </a>
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-700 hover:text-black"
              >
                MYPAGE
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* 메인 배너 슬라이더 */}
      <section className="relative h-[60vh] min-h-[400px] w-full bg-gray-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h2 className="mb-4 text-3xl font-light tracking-wider text-gray-900 md:text-4xl">
              NEW COLLECTION
            </h2>
            <p className="text-sm text-gray-600">Discover the latest trends</p>
          </div>
        </div>
      </section>

      {/* NEW 섹션 */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-light tracking-wide text-gray-900">
            NEW
          </h2>
          <a
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-black"
          >
            MORE VIEW →
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* BEST 섹션 */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-light tracking-wide text-gray-900">
            BEST
          </h2>
          <a
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-black"
          >
            MORE VIEW →
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {bestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 푸터 */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="space-y-8">
            {/* 링크 */}
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="text-gray-600 hover:text-black">
                TERMS OF USE
              </a>
              <a href="#" className="text-gray-600 hover:text-black">
                PRIVACY POLICY
              </a>
              <a href="#" className="text-gray-600 hover:text-black">
                SHOP GUIDE
              </a>
            </div>

            {/* 회사 정보 */}
            <div className="space-y-2 text-xs text-gray-600">
              <p>MON-FRI 11:00-17:00</p>
              <p>WEEKEND, HOLIDAY OFF</p>
              <p className="mt-2">유선상담을 지원하지 않습니다.</p>
              <p className="mt-4">COMPANY: TUNETONE</p>
              <p className="mt-4">
                Copyright ©TUNETONE All rights reserved.
              </p>
            </div>

            {/* SNS 링크 */}
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-600 hover:text-black"
                aria-label="Instagram"
              >
                INSTAGRAM
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-black"
                aria-label="Facebook"
              >
                FACEBOOK
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
