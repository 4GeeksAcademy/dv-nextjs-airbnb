export const RoomLoadingState = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <div className="animate-pulse">
        <div className="h-4 w-32 rounded bg-gray-200" />
        <div className="mt-4 h-10 w-2/3 rounded bg-gray-200" />
        <div className="mt-2 h-5 w-56 rounded bg-gray-200" />
        <div className="mt-6 flex items-center gap-4 border-t border-gray-100 pt-6">
          <div className="h-12 w-12 rounded-full bg-gray-200" />
          <div className="space-y-2">
            <div className="h-4 w-36 rounded bg-gray-200" />
            <div className="h-3 w-48 rounded bg-gray-200" />
          </div>
        </div>
        <div className="mt-8 h-[320px] rounded-[32px] bg-gray-200" />
        <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3">
            <div className="h-6 w-52 rounded bg-gray-200" />
            <div className="h-4 w-full rounded bg-gray-200" />
            <div className="h-4 w-11/12 rounded bg-gray-200" />
            <div className="mt-6 grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-20 rounded-2xl bg-gray-200" />
              ))}
            </div>
            <div className="mt-8 h-5 w-40 rounded bg-gray-200" />
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-12 rounded-xl bg-gray-200" />
              ))}
            </div>
          </div>
          <div className="h-96 rounded-[28px] bg-gray-200" />
        </div>
      </div>
    </div>
  );
};
