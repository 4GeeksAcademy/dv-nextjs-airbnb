"use client";

import Link from "next/link";
import { useRef } from "react";

import { ListingCard } from "@/components/ListingCard";
import type { Section } from "@/types";

type ListingSectionProps = {
  section: Section;
};

export const ListingSection = ({ section }: ListingSectionProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByCards = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const distance = 520;
    container.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-5">
      <div className="w-full">
        <div className="mb-3 flex items-center justify-between px-4 md:px-8">
          <Link
            href="/catalog"
            className="text-lg font-bold leading-tight text-gray-900 transition hover:text-gray-700"
          >
            {section.title}
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Desplazar a la izquierda"
              onClick={() => scrollByCards("left")}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200 hover:text-gray-700"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Desplazar a la derecha"
              onClick={() => scrollByCards("right")}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200"
            >
              ›
            </button>
          </div>
        </div>

        <div ref={scrollContainerRef} className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide md:px-8">
          {section.listings.map((listing, index) => (
            <ListingCard key={`${listing.id}-${index}`} listing={listing} href={`/rooms/${listing.id}`} />
          ))}
        </div>
      </div>
    </section>
  );
};
