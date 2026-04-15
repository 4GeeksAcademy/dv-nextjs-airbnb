import type { Room } from "@/types";

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
}

type RoomHostInfoProps = {
  room: Room;
};

export const RoomHostInfo = ({ room }: RoomHostInfoProps) => {
  return (
    <div className="mt-6 flex items-center gap-4 border-t border-gray-100 pt-6">
      <div
        className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm ${room.gradient}`}
      >
        {getInitials(room.hostName)}
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-900">
          Anfitrión: {room.hostName}
        </p>
        <p className="text-sm text-gray-500">
          Lleva {room.hostYears}{" "}
          {room.hostYears === 1 ? "año" : "años"} siendo anfitrión
        </p>
      </div>
    </div>
  );
};
