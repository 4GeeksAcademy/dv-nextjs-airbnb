"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Navbar } from "@/components/Navbar";
import { SearchBar } from "@/components/SearchBar";
import { RoomHeader } from "@/components/RoomHeader";
import { RoomHostInfo } from "@/components/RoomHostInfo";
import { RoomGallery } from "@/components/RoomGallery";
import { RoomAmenities } from "@/components/RoomAmenities";
import { RoomBookingCard } from "@/components/RoomBookingCard";
import { RoomLoadingState } from "@/components/RoomLoadingState";
import { rooms } from "@/data/rooms";
import type { Room } from "@/types";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function diffDays(from: string, to: string): number {
  if (!from || !to) return 0;
  const diff = new Date(to).getTime() - new Date(from).getTime();
  return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const RoomDetailPage = () => {
  const PHOTO_COUNT = 4;
  const params = useParams<{ id: string }>();
  const roomId = Array.isArray(params.id) ? params.id[0] : params.id;

  const [room, setRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [guestCount, setGuestCount] = useState(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  useEffect(() => {
    setIsLoading(true);
    setRoom(null);
    setCurrentPhotoIndex(0);
    setGuestCount(1);
    setCheckIn("");
    setCheckOut("");

    const timeoutId = window.setTimeout(() => {
      const foundRoom = rooms.find((item) => item.id === roomId) ?? null;
      setRoom(foundRoom);
      setIsLoading(false);
    }, 900);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [roomId]);

  const selectedNights =
    checkIn && checkOut ? diffDays(checkIn, checkOut) : (room?.nights ?? 1);

  function showPreviousPhoto() {
    setCurrentPhotoIndex((previous) =>
      previous === 0 ? PHOTO_COUNT - 1 : previous - 1
    );
  }

  function showNextPhoto() {
    setCurrentPhotoIndex((previous) =>
      previous === PHOTO_COUNT - 1 ? 0 : previous + 1
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="sticky top-0 z-10 bg-white">
        <Navbar />
        <SearchBar />
      </div>

      {isLoading ? (
        <RoomLoadingState />
      ) : room ? (
        <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
          <Link href="/catalog" className="text-sm font-medium text-gray-500 transition hover:text-gray-900">
            ← Volver al catálogo
          </Link>

          <RoomHeader room={room} />
          <RoomHostInfo room={room} />
          <RoomGallery 
            room={room}
            currentPhotoIndex={currentPhotoIndex}
            onPrevious={showPreviousPhoto}
            onNext={showNextPhoto}
            onSelectPhoto={setCurrentPhotoIndex}
          />

          <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-start">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900">
                Alojamiento completo en {room.location}
              </h2>
              <p className="mt-3 text-base leading-7 text-gray-600">{room.summary}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Huéspedes", value: room.guests },
                  { label: "Habitaciones", value: room.bedrooms },
                  { label: "Camas", value: room.beds },
                  { label: "Baños", value: room.baths },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">{label}</p>
                    <p className="mt-2 text-lg font-semibold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>

              <RoomAmenities amenities={room.amenities} />
            </section>

            <RoomBookingCard
              room={room}
              guestCount={guestCount}
              onGuestCountChange={setGuestCount}
              checkIn={checkIn}
              onCheckInChange={setCheckIn}
              checkOut={checkOut}
              onCheckOutChange={setCheckOut}
              selectedNights={selectedNights}
            />
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-4xl px-4 py-16 text-center md:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">No encontrado</p>
          <h1 className="mt-4 text-3xl font-semibold text-gray-900">No encontramos esa habitación</h1>
          <p className="mt-3 text-gray-600">El id de la URL no coincide con ningún alojamiento disponible.</p>
          <Link href="/catalog" className="mt-8 inline-flex rounded-full bg-[#FF385C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e0304e]">
            Volver al catálogo
          </Link>
        </div>
      )}
    </main>
  );
};

export default RoomDetailPage;