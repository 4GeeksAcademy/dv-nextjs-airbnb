import type { Listing } from "@/types";

type MapPlaceholderProps = {
  listings: Listing[];
};

const pinPositions = [
  "left-[12%] top-[16%]",
  "left-[34%] top-[22%]",
  "left-[57%] top-[18%]",
  "left-[78%] top-[28%]",
  "left-[20%] top-[44%]",
  "left-[43%] top-[50%]",
  "left-[66%] top-[46%]",
  "left-[84%] top-[56%]",
  "left-[14%] top-[70%]",
  "left-[36%] top-[76%]",
  "left-[58%] top-[72%]",
  "left-[80%] top-[80%]",
];

export const MapPlaceholder = ({ listings }: MapPlaceholderProps) => {
  return (
    <div className="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl bg-gray-200">
      {/* Fondo tipo mapa con cuadrícula */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(107,114,128,0.45)_1px,transparent_0)] bg-[size:24px_24px] opacity-60" />

      {/* Pins de alojamientos */}
      {listings.map((listing, i) => {
        const positionClass = pinPositions[i % pinPositions.length];

        return (
          <div key={listing.id} className={`absolute ${positionClass}`}>
            <div className="group relative">
              {/* Precio como pin */}
              <div className="cursor-pointer rounded-full bg-gray-900 px-2.5 py-1 text-xs font-bold text-white shadow-lg transition-transform hover:scale-110 hover:bg-[#FF385C]">
                ${listing.price}
              </div>
              {/* Tooltip con título */}
              <div className="pointer-events-none absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-semibold text-gray-900 shadow-xl group-hover:block">
                {listing.title}
              </div>
            </div>
          </div>
        );
      })}

      {/* Etiqueta central */}
      <div className="relative z-10 rounded-xl bg-white/80 px-6 py-3 text-center shadow backdrop-blur-sm">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">Mapa</p>
        <p className="mt-1 text-sm text-gray-700">{listings.length} alojamientos</p>
      </div>
    </div>
  );
};
