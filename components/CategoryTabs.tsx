"use client";

import { useState } from "react";

const categories = [
  { id: "alojamientos", label: "Alojamientos", emoji: "🏠", isNew: false },
  { id: "experiencias", label: "Experiencias", emoji: "🎈", isNew: true },
  { id: "servicios", label: "Servicios", emoji: "🔔", isNew: true },
];

type CategoryTabsProps = {
  inNavbar?: boolean;
};

export const CategoryTabs = ({ inNavbar = false }: CategoryTabsProps) => {
  const [active, setActive] = useState("alojamientos");

  return (
    <div
      className={`flex ${
        inNavbar
          ? "gap-0"
          : "justify-center gap-2 border-b border-gray-200 pt-4"
      }`}
    >
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setActive(cat.id)}
          className={`relative flex flex-shrink-0 flex-col items-center gap-1 px-5 pb-3 pt-5 text-xs font-medium transition ${
            active === cat.id
              ? "border-b-2 border-gray-900 text-gray-900"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {/* Badge NOVEDAD centrado sobre el emoji */}
          {cat.isNew && (
            <span className="absolute top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gray-900 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
              NOVEDAD
            </span>
          )}
          <span className="text-2xl leading-none">{cat.emoji}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  );
};
