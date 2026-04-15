import Link from "next/link";

import type { Listing } from "@/types";

type ListingCardProps = {
  listing: Listing;
  fullWidth?: boolean;
  href?: string;
};

export const ListingCard = ({ listing, fullWidth = false, href }: ListingCardProps) => {
  const cardContent = (
    <>
      {/* Imagen / placeholder con gradiente */}
      <div
        className={`relative w-full overflow-hidden rounded-xl ${
          fullWidth ? "h-[200px] md:h-[220px]" : "h-[150px] md:h-[180px]"
        } ${listing.gradient}`}
      >
        {/* Badge Favorito */}
        <div className="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-gray-800 shadow-sm backdrop-blur-sm">
          Favorito entre...
        </div>

        {/* Corazón */}
        <span
          aria-hidden="true"
          className="absolute right-2 top-2 text-white drop-shadow-md transition hover:scale-110"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        </span>
      </div>

      {/* Información */}
      <div className="mt-2 space-y-0.5">
        <p className="line-clamp-2 text-sm font-semibold leading-tight text-gray-900">
          {listing.title}
        </p>
        <p className="text-xs text-gray-500">
          ${listing.price} por {listing.nights} noches · ★ {listing.rating}
        </p>
      </div>
    </>
  );

  const className = fullWidth
    ? "block w-full"
    : "block w-[47vw] max-w-[220px] flex-shrink-0 transition-transform hover:-translate-y-0.5 md:w-[220px]";

  if (href) {
    return (
      <Link href={href} className={className}>
        {cardContent}
      </Link>
    );
  }

  return <div className={className}>{cardContent}</div>;
};