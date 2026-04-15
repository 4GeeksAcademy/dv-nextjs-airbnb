import type { Room } from "@/types";

interface StarRatingProps {
  rating: number;
}

const StarRating = ({ rating }: StarRatingProps) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 24 24"
          className={`h-3.5 w-3.5 ${star <= Math.round(rating) ? "fill-[#FF385C]" : "fill-gray-200"}`}
        >
          <path d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
        </svg>
      ))}
    </div>
  );
};

type RoomBookingCardProps = {
  room: Room;
  guestCount: number;
  onGuestCountChange: (count: number) => void;
  checkIn: string;
  onCheckInChange: (date: string) => void;
  checkOut: string;
  onCheckOutChange: (date: string) => void;
  selectedNights: number;
};

export const RoomBookingCard = ({
  room,
  guestCount,
  onGuestCountChange,
  checkIn,
  onCheckInChange,
  checkOut,
  onCheckOutChange,
  selectedNights,
}: RoomBookingCardProps) => {
  const today = new Date().toISOString().split("T")[0] ?? "";
  const subtotal = room.price * selectedNights;
  const cleaningFee = 18;
  const serviceFee = 12;
  const total = subtotal + cleaningFee + serviceFee;

  return (
    <aside className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,0.08)]">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-gray-900">
            ${room.price}
          </span>
          <span className="text-sm text-gray-500">/ noche</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm">
          <StarRating rating={room.rating} />
          <span className="font-semibold text-gray-800">{room.rating}</span>
          <span className="text-gray-400">({room.reviewCount})</span>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-gray-300 focus-within:border-gray-800 focus-within:ring-1 focus-within:ring-gray-800">
        <div className="grid grid-cols-2 divide-x divide-gray-300">
          <div className="px-3 py-2">
            <label
              htmlFor="check-in"
              className="block cursor-pointer text-[10px] font-semibold uppercase tracking-wide text-gray-500"
            >
              Entrada
            </label>
            <input
              id="check-in"
              type="date"
              value={checkIn}
              min={today}
              max={checkOut || undefined}
              onChange={(e) => onCheckInChange(e.target.value)}
              className="mt-0.5 w-full cursor-pointer bg-transparent text-sm text-gray-900 focus:outline-none"
            />
          </div>
          <div className="px-3 py-2">
            <label
              htmlFor="check-out"
              className="block cursor-pointer text-[10px] font-semibold uppercase tracking-wide text-gray-500"
            >
              Salida
            </label>
            <input
              id="check-out"
              type="date"
              value={checkOut}
              min={checkIn || today}
              onChange={(e) => onCheckOutChange(e.target.value)}
              className="mt-0.5 w-full cursor-pointer bg-transparent text-sm text-gray-900 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between rounded-xl border border-gray-300 px-4 py-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
            Huéspedes
          </p>
          <p className="mt-0.5 text-sm text-gray-900">
            {guestCount} {guestCount === 1 ? "huésped" : "huéspedes"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onGuestCountChange(Math.max(1, guestCount - 1))}
            disabled={guestCount <= 1}
            aria-label="Reducir huéspedes"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-lg leading-none text-gray-700 transition hover:border-gray-900 disabled:opacity-30"
          >
            −
          </button>
          <span className="w-4 text-center text-sm font-semibold text-gray-900">
            {guestCount}
          </span>
          <button
            type="button"
            onClick={() =>
              onGuestCountChange(Math.min(room.guests, guestCount + 1))
            }
            disabled={guestCount >= room.guests}
            aria-label="Aumentar huéspedes"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-lg leading-none text-gray-700 transition hover:border-gray-900 disabled:opacity-30"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        className="mt-4 w-full rounded-full bg-gradient-to-r from-[#FF385C] to-[#e31c5f] py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
      >
        Reservar
      </button>
      <p className="mt-2 text-center text-xs text-gray-400">
        No se realizará ningún cargo todavía
      </p>

      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between text-gray-600">
          <span className="underline underline-offset-2">
            ${room.price} × {selectedNights}{" "}
            {selectedNights === 1 ? "noche" : "noches"}
          </span>
          <span>${subtotal}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span className="underline underline-offset-2">Tarifa de limpieza</span>
          <span>${cleaningFee}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span className="underline underline-offset-2">Tarifa de servicio</span>
          <span>${serviceFee}</span>
        </div>
        <div className="flex justify-between border-t border-gray-200 pt-3 font-semibold text-gray-900">
          <span>Total</span>
          <span>${total}</span>
        </div>
      </div>
    </aside>
  );
};
