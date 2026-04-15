import type { Room } from "@/types";

type RoomPhoto = {
  id: string;
  label: string;
  gradient: string;
};

const getRoomPhotos = (room: Room): RoomPhoto[] => {
  return [
    { id: `${room.id}-1`, label: "Vista principal", gradient: room.gradient },
    {
      id: `${room.id}-2`,
      label: "Sala de estar",
      gradient: "bg-gradient-to-br from-stone-200 via-zinc-100 to-stone-300",
    },
    {
      id: `${room.id}-3`,
      label: "Dormitorio",
      gradient: "bg-gradient-to-br from-sky-200 via-blue-100 to-indigo-200",
    },
    {
      id: `${room.id}-4`,
      label: "Zona exterior",
      gradient: "bg-gradient-to-br from-emerald-200 via-teal-100 to-cyan-200",
    },
  ];
};

type RoomGalleryProps = {
  room: Room;
  currentPhotoIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  onSelectPhoto: (index: number) => void;
};

export const RoomGallery = ({
  room,
  currentPhotoIndex,
  onPrevious,
  onNext,
  onSelectPhoto,
}: RoomGalleryProps) => {
  const photos = getRoomPhotos(room);
  const currentPhoto = photos[currentPhotoIndex];

  return (
    <section className="mt-8">
      <div
        className={`relative h-[320px] overflow-hidden rounded-[32px] shadow-[0_24px_80px_rgba(15,23,42,0.18)] md:h-[420px] ${currentPhoto.gradient}`}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <div className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-gray-900 backdrop-blur-sm">
          Foto {currentPhotoIndex + 1} de {photos.length}
        </div>

        <div className="absolute bottom-5 left-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
            Galería
          </p>
          <p className="mt-2 text-2xl font-semibold md:text-3xl">
            {currentPhoto.label}
          </p>
        </div>

        <div className="absolute bottom-5 right-5 flex items-center gap-3">
          <button
            type="button"
            onClick={onPrevious}
            className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-gray-900 backdrop-blur-sm transition hover:bg-white"
          >
            Anterior
          </button>
          <button
            type="button"
            onClick={onNext}
            className="rounded-full bg-[#FF385C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#e0304e]"
          >
            Siguiente
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => onSelectPhoto(index)}
            className={`overflow-hidden rounded-2xl border text-left transition ${
              index === currentPhotoIndex
                ? "border-gray-900 ring-2 ring-gray-900/10"
                : "border-gray-200 hover:border-gray-400"
            }`}
          >
            <div className={`h-20 w-full ${photo.gradient}`} />
            <div className="px-3 py-2">
              <p className="text-sm font-medium text-gray-900">
                {photo.label}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
