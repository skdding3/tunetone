import Image from "next/image";

// 샘플 상품 데이터
const newProducts = [
  {
    id: 1,
    name: "Fender Premium Leather Guitar Strap",
    price: 89000,
    image: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=400&h=500&fit=crop",
    models: ["Brown", "Black"],
  },
  {
    id: 2,
    name: "Dunlop Tortex Standard Picks (12개)",
    price: 12000,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=500&fit=crop",
    models: ["0.73mm", "0.88mm", "1.0mm"],
  },
  {
    id: 3,
    name: "Planet Waves Instrument Cable 3m",
    price: 35000,
    image: "https://images.unsplash.com/photo-1516924962500-2b4b2b8c6a66?w=400&h=500&fit=crop",
    models: ["3m", "5m", "10m"],
  },
  {
    id: 4,
    name: "Gator Cases Hard Shell Guitar Case",
    price: 180000,
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=500&fit=crop",
    models: ["Acoustic", "Electric"],
  },
];

const bestProducts = [
  {
    id: 5,
    name: "[*베스트셀러] Boss TU-3 Chromatic Tuner",
    price: 125000,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=500&fit=crop",
    models: ["Black"],
  },
  {
    id: 6,
    name: "[*인기상품] Hercules Guitar Stand GS414B",
    price: 45000,
    image: "https://images.unsplash.com/photo-1516924962500-2b4b2b8c6a66?w=400&h=500&fit=crop",
    models: ["Black"],
  },
  {
    id: 7,
    name: "Ernie Ball Regular Slinky Strings Set",
    price: 15000,
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=500&fit=crop",
    models: ["9-42", "10-46", "11-48"],
  },
  {
    id: 8,
    name: "[*1000개 이상 판매] Guitar Capo",
    price: 18000,
    image: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=400&h=500&fit=crop",
    models: ["Classic", "Pro"],
  },
];

// 상품 카드 컴포넌트
function ProductCard({ product }: { product: typeof newProducts[0] }) {
  return (
    <a href="#" className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
      </div>
      <div className="mt-3 space-y-2">
        <h3 className="text-sm font-medium leading-tight text-gray-100 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-base font-semibold text-white">
          {product.price.toLocaleString()}원
        </p>
        <div className="flex flex-wrap gap-1.5">
          {product.models.map((model, idx) => (
            <span
              key={idx}
              className="rounded border border-gray-600 bg-gray-800 px-2 py-0.5 text-xs text-gray-300"
            >
              {model}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* 헤더 */}
      <header className="sticky top-0 z-50 border-b border-gray-800 bg-black">
        {/* 상단 배너 */}
        <div className="bg-black px-4 py-2 text-center text-xs text-white">
          <a href="#" className="hover:underline">
            신규 입고 악세서리 5% 할인 이벤트 진행중
          </a>
        </div>

        {/* 메인 헤더 */}
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <a href="/" className="flex items-center">
              <svg
                viewBox="0 0 300 100"
                className="h-12 w-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Icon: Crossed musical instruments - positioned at top */}
                <g transform="translate(150, 20)">
                  {/* Left element: Tuning fork (angled up-left) */}
                  <g transform="translate(-20, 5) rotate(-25)">
                    {/* Base circle with small hole in center */}
                    <circle cx="0" cy="10" r="4.5" fill="white"/>
                    <circle cx="0" cy="10" r="1.5" fill="black"/>
                    {/* Two parallel slightly curved prongs extending upwards */}
                    <path d="M-2.5 10 Q-3.5 6 -4.5 0" stroke="white" strokeWidth="2.8" fill="none" strokeLinecap="round"/>
                    <path d="M2.5 10 Q3.5 6 4.5 0" stroke="white" strokeWidth="2.8" fill="none" strokeLinecap="round"/>
                  </g>
                  
                  {/* Right element: Guitar neck (angled up-right, crosses at midpoint) */}
                  <g transform="translate(20, 5) rotate(25)">
                    {/* Elongated tapered shape */}
                    <rect x="-3.5" y="0" width="7" height="16" rx="0.8" fill="white"/>
                    {/* Three small solid dots near upper right tip - arranged vertically */}
                    <circle cx="2.8" cy="2.5" r="1.2" fill="black"/>
                    <circle cx="2.8" cy="5.5" r="1.2" fill="black"/>
                    <circle cx="2.8" cy="8.5" r="1.2" fill="black"/>
                  </g>
                </g>
                
                {/* Text: TuneTone - positioned below icon */}
                <text 
                  x="150" 
                  y="75" 
                  fontFamily="Arial, sans-serif" 
                  fontSize="20" 
                  fontWeight="bold" 
                  textAnchor="middle" 
                  fill="white" 
                  letterSpacing="0.8"
                >
                  TuneTone
                </text>
              </svg>
            </a>
            <div className="flex items-center gap-4">
              <button className="text-gray-300 hover:text-white">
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
              <button className="relative text-gray-300 hover:text-white">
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
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-white text-xs text-black">
                  0
                </span>
              </button>
              <button className="text-gray-300 hover:text-white">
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
        <nav className="border-t border-gray-800 bg-black">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex items-center justify-between overflow-x-auto py-3">
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-300 hover:text-white"
              >
                STRAP
              </a>
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-300 hover:text-white"
              >
                PICK
              </a>
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-300 hover:text-white"
              >
                CABLE
              </a>
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-300 hover:text-white"
              >
                CASE
              </a>
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-300 hover:text-white"
              >
                STAND
              </a>
              <a
                href="#"
                className="whitespace-nowrap px-3 text-sm font-medium text-gray-300 hover:text-white"
              >
                ACCESSORY
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* 메인 배너 슬라이더 */}
      <section className="relative h-[60vh] min-h-[400px] w-full bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h2 className="mb-4 text-3xl font-light tracking-wider text-white md:text-4xl">
              TUNE TONE!
            </h2>
            {/* <p className="text-sm text-gray-400">프리미엄 악기 악세서리와 함께하는 음악 여정</p> */}
          </div>
        </div>
      </section>

      {/* NEW 섹션 */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-light tracking-wide text-white">
            NEW ARRIVALS
          </h2>
          <a
            href="#"
            className="text-sm font-medium text-gray-400 hover:text-white"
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
          <h2 className="text-2xl font-light tracking-wide text-white">
            BEST SELLERS
          </h2>
          <a
            href="#"
            className="text-sm font-medium text-gray-400 hover:text-white"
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
      <footer className="border-t border-gray-800 bg-black">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="space-y-8">
            {/* 링크 */}
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white">
                TERMS OF USE
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                PRIVACY POLICY
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                SHOP GUIDE
              </a>
            </div>

            {/* 회사 정보 */}
            <div className="space-y-2 text-xs text-gray-400">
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
                className="text-gray-400 hover:text-white"
                aria-label="Instagram"
              >
                INSTAGRAM
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white"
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
