export const SearchBar = () => {
  return (
    <>
      {/* Mobile: pill compacto */}
      <div className="px-4 pb-3 pt-4 md:hidden">
        <button className="flex w-full items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-3.5 shadow-md transition hover:shadow-lg">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="h-5 w-5 flex-shrink-0 text-gray-500"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <span className="text-sm font-medium text-gray-400">Empieza la búsqueda</span>
        </button>
      </div>

      {/* Desktop: buscador expandido 3 secciones */}
      <div className="hidden bg-[#f7f7f7] py-5 md:block">
        <div className="mx-auto flex max-w-3xl items-stretch overflow-hidden rounded-full border border-gray-300 bg-white shadow-md">
          {/* Dónde */}
          <button className="flex flex-1 flex-col items-start rounded-l-full px-8 py-3 text-left transition hover:bg-gray-100">
            <span className="text-xs font-bold text-gray-900">Dónde</span>
            <span className="text-sm text-gray-400">Explora destinos</span>
          </button>

          <div className="my-3 w-px flex-shrink-0 bg-gray-300" />

          {/* Fechas */}
          <button className="flex flex-1 flex-col items-start px-8 py-3 text-left transition hover:bg-gray-100">
            <span className="text-xs font-bold text-gray-900">Fechas</span>
            <span className="text-sm text-gray-400">Agrega fechas</span>
          </button>

          <div className="my-3 w-px flex-shrink-0 bg-gray-300" />

          {/* Quién + botón buscar */}
          <div className="flex flex-1 items-center justify-between gap-3 py-3 pl-8 pr-3">
            <button className="flex flex-col items-start text-left">
              <span className="text-xs font-bold text-gray-900">Quién</span>
              <span className="text-sm text-gray-400">¿Cuántos?</span>
            </button>
            <button
              aria-label="Buscar"
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#FF385C] transition hover:bg-[#e0304e]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="white"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
