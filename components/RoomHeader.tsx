import type { Room } from "@/types";

type StarRatingProps = {
  rating: number;
};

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

type RoomHeaderProps = {
  room: Room;
};

export const RoomHeader = ({ room }: RoomHeaderProps) => {
  return (
    <div className="mt-4">
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl">
        {room.title}
      </h1>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-700">
        <StarRating rating={room.rating} />
        <span className="font-semibold">{room.rating}</span>
        <span className="text-gray-400">·</span>
        <span className="cursor-pointer underline underline-offset-2">
          {room.reviewCount} reseñas
        </span>
        <span className="text-gray-400">·</span>
        <span className="text-gray-600">{room.location}</span>
      </div>
    </div>
  );
};
