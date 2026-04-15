"use client";

import { useEffect, useState } from "react";

import { ListingCard } from "@/components/ListingCard";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { Navbar } from "@/components/Navbar";
import { SearchBar } from "@/components/SearchBar";
import { rooms } from "@/data/rooms";
import type { Room } from "@/types";

type SortOrder = "asc" | "desc";

const SortIcon = ({ order }: { order: SortOrder }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={`h-4 w-4 transition-transform ${order === "desc" ? "rotate-180" : ""}`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 4.5h14.25M3 9h9.75M3 13.5h5.25m5.25-.75L17.25 9m0 0L21 12.75M17.25 9v12"
      />
    </svg>
  );
};

const CatalogLoadingState = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <div className="animate-pulse">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <div className="h-8 w-72 rounded bg-gray-200" />
            <div className="mt-2 h-4 w-40 rounded bg-gray-200" />
          </div>
          <div className="h-10 w-52 rounded-full bg-gray-200" />
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="space-y-2">
              <div className="h-[200px] rounded-xl bg-gray-200 md:h-[220px]" />
              <div className="h-4 w-3/4 rounded bg-gray-200" />
              <div className="h-3 w-2/3 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CatalogPage = () => {
  const [sort, setSort] = useState<SortOrder>("asc");
  const [isLoading, setIsLoading] = useState(true);
  const [catalogRooms, setCatalogRooms] = useState<Room[]>([]);

  useEffect(() => {
    setIsLoading(true);
    setCatalogRooms([]);

    const timeoutId = window.setTimeout(() => {
      setCatalogRooms(rooms);
      setIsLoading(false);
    }, 700);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  const sorted = [...catalogRooms].sort((a, b) =>
    sort === "asc" ? a.price - b.price : b.price - a.price
  );

  const toggleSort = () => {
    setSort((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-10 bg-white">
        <Navbar />
        <SearchBar />
      </div>

      {isLoading ? (
        <CatalogLoadingState />
      ) : (
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900 md:text-2xl">
                {sorted.length} alojamientos encontrados
              </h1>
              <p className="mt-0.5 text-sm text-gray-500">Ordenados por precio</p>
            </div>

            <button
              onClick={toggleSort}
              className="flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-gray-900 hover:bg-gray-50"
            >
              <SortIcon order={sort} />
              {sort === "asc" ? "Precio: menor a mayor" : "Precio: mayor a menor"}
            </button>
          </div>

          <div className="flex flex-col gap-6 md:flex-row">
            <div className="min-w-0 flex-1">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {sorted.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    fullWidth
                    href={`/rooms/${listing.id}`}
                  />
                ))}
              </div>
            </div>

            <div className="w-full md:w-[400px] md:flex-shrink-0">
              <div className="md:sticky md:top-[140px] md:h-[calc(100vh-160px)]">
                <MapPlaceholder listings={sorted} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CatalogPage;
