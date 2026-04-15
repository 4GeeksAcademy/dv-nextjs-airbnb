import Link from "next/link";

import { CategoryTabs } from "@/components/CategoryTabs";

export const Navbar = () => {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-[64px] md:gap-6 md:px-8">

        {/* Logo */}
        <Link href="/" aria-label="Airbnb inicio" className="flex flex-shrink-0 items-center gap-1.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            className="h-8 w-8"
            fill="#FF385C"
          >
            <path d="M16 1C9.925 1 5 8.178 5 12.715c0 3.042 1.518 5.733 3.876 7.54L16 31l7.124-10.745C25.482 18.448 27 15.757 27 12.715 27 8.178 22.075 1 16 1zm0 17.143a4.429 4.429 0 1 1 0-8.857 4.429 4.429 0 0 1 0 8.857z" />
          </svg>
          <span className="hidden text-xl font-bold text-[#FF385C] md:inline">airbnb</span>
        </Link>

        {/* CategoryTabs centradas — solo desktop */}
        <div className="hidden flex-1 items-end justify-center md:flex">
          <CategoryTabs inNavbar />
        </div>

        {/* Menú derecho */}
        <div className="flex flex-shrink-0 items-center gap-1">
          <button
            type="button"
            className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 md:block"
          >
            Conviértete en anfitrión
          </button>

          {/* Icono de globo */}
          <button
            aria-label="Cambiar idioma"
            className="hidden rounded-full p-2 text-gray-700 transition hover:bg-gray-100 md:flex"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253M3 12a8.959 8.959 0 0 1 .284-2.253" />
            </svg>
          </button>

          {/* Menú hamburguesa + avatar */}
          <button
            aria-label="Menú de usuario"
            className="flex items-center gap-2 rounded-full border border-gray-300 px-3 py-2 transition hover:shadow-md"
          >
            {/* Hamburguesa */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4 text-gray-700">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
            {/* Avatar genérico */}
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="h-5 w-5">
                <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3 19.5a9 9 0 1 1 18 0v.75a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1-.75-.75V19.5Z" clipRule="evenodd" />
              </svg>
            </span>
          </button>
        </div>

      </div>
    </header>
  );
};