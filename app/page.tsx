import { CategoryTabs } from "@/components/CategoryTabs";
import { ListingSection } from "@/components/ListingSection";
import { Navbar } from "@/components/Navbar";
import { SearchBar } from "@/components/SearchBar";
import type { Section } from "@/types";

const sections: Section[] = [
  {
    id: "bogota",
    title: "Alojamientos populares en Bogotá",
    listings: [
      { id: "b1", title: "Habitación en Bogotá", price: 102, nights: 2, rating: 4.81, gradient: "bg-gradient-to-br from-slate-400 to-slate-600" },
      { id: "b2", title: "Apartamento en Chapinero Central", price: 84, nights: 2, rating: 5.0, gradient: "bg-gradient-to-br from-blue-300 to-blue-500" },
      { id: "b3", title: "Apartamento en La Candelaria", price: 75, nights: 2, rating: 4.72, gradient: "bg-gradient-to-br from-emerald-300 to-teal-500" },
      { id: "b4", title: "Loft en Usaquén", price: 120, nights: 2, rating: 4.93, gradient: "bg-gradient-to-br from-amber-300 to-orange-400" },
      { id: "b1", title: "Habitación en Bogotá", price: 102, nights: 2, rating: 4.81, gradient: "bg-gradient-to-br from-slate-400 to-slate-600" },
      { id: "b2", title: "Apartamento en Chapinero Central", price: 84, nights: 2, rating: 5.0, gradient: "bg-gradient-to-br from-blue-300 to-blue-500" },
      { id: "b3", title: "Apartamento en La Candelaria", price: 75, nights: 2, rating: 4.72, gradient: "bg-gradient-to-br from-emerald-300 to-teal-500" },
      { id: "b4", title: "Loft en Usaquén", price: 120, nights: 2, rating: 4.93, gradient: "bg-gradient-to-br from-amber-300 to-orange-400" },
      { id: "b1", title: "Habitación en Bogotá", price: 102, nights: 2, rating: 4.81, gradient: "bg-gradient-to-br from-slate-400 to-slate-600" },
      { id: "b2", title: "Apartamento en Chapinero Central", price: 84, nights: 2, rating: 5.0, gradient: "bg-gradient-to-br from-blue-300 to-blue-500" },
    ],
  },
  {
    id: "madrid",
    title: "Disponibles el próximo mes cerca de Madrid",
    listings: [
      { id: "m1", title: "Habitación en Cuatro Caminos", price: 108, nights: 2, rating: 4.88, gradient: "bg-gradient-to-br from-rose-300 to-rose-500" },
      { id: "m2", title: "Apartamento en Embajadores", price: 380, nights: 2, rating: 4.76, gradient: "bg-gradient-to-br from-violet-300 to-purple-500" },
      { id: "m3", title: "Habitación en Retiro", price: 95, nights: 2, rating: 4.65, gradient: "bg-gradient-to-br from-cyan-300 to-sky-500" },
      { id: "m4", title: "Casa en Malasaña", price: 210, nights: 2, rating: 4.90, gradient: "bg-gradient-to-br from-lime-300 to-green-500" },
      { id: "m1", title: "Habitación en Cuatro Caminos", price: 108, nights: 2, rating: 4.88, gradient: "bg-gradient-to-br from-rose-300 to-rose-500" },
      { id: "m2", title: "Apartamento en Embajadores", price: 380, nights: 2, rating: 4.76, gradient: "bg-gradient-to-br from-violet-300 to-purple-500" },
      { id: "m3", title: "Habitación en Retiro", price: 95, nights: 2, rating: 4.65, gradient: "bg-gradient-to-br from-cyan-300 to-sky-500" },
      { id: "m4", title: "Casa en Malasaña", price: 210, nights: 2, rating: 4.90, gradient: "bg-gradient-to-br from-lime-300 to-green-500" },
      { id: "m1", title: "Habitación en Cuatro Caminos", price: 108, nights: 2, rating: 4.88, gradient: "bg-gradient-to-br from-rose-300 to-rose-500" },
      { id: "m2", title: "Apartamento en Embajadores", price: 380, nights: 2, rating: 4.76, gradient: "bg-gradient-to-br from-violet-300 to-purple-500" },
    ],
  },
  {
    id: "medellin",
    title: "Quédate en Medellín",
    listings: [
      { id: "me1", title: "Apartamento en El Poblado", price: 135, nights: 2, rating: 4.95, gradient: "bg-gradient-to-br from-fuchsia-300 to-pink-500" },
      { id: "me2", title: "Loft en Laureles", price: 98, nights: 2, rating: 4.70, gradient: "bg-gradient-to-br from-orange-300 to-red-400" },
      { id: "me3", title: "Habitación en Envigado", price: 65, nights: 2, rating: 4.82, gradient: "bg-gradient-to-br from-indigo-300 to-blue-500" },
      { id: "me4", title: "Casa en Belén", price: 155, nights: 2, rating: 4.88, gradient: "bg-gradient-to-br from-teal-300 to-emerald-500" },
      { id: "me1", title: "Apartamento en El Poblado", price: 135, nights: 2, rating: 4.95, gradient: "bg-gradient-to-br from-fuchsia-300 to-pink-500" },
      { id: "me2", title: "Loft en Laureles", price: 98, nights: 2, rating: 4.70, gradient: "bg-gradient-to-br from-orange-300 to-red-400" },
      { id: "me3", title: "Habitación en Envigado", price: 65, nights: 2, rating: 4.82, gradient: "bg-gradient-to-br from-indigo-300 to-blue-500" },
      { id: "me4", title: "Casa en Belén", price: 155, nights: 2, rating: 4.88, gradient: "bg-gradient-to-br from-teal-300 to-emerald-500" },
      { id: "me1", title: "Apartamento en El Poblado", price: 135, nights: 2, rating: 4.95, gradient: "bg-gradient-to-br from-fuchsia-300 to-pink-500" },
      { id: "me2", title: "Loft en Laureles", price: 98, nights: 2, rating: 4.70, gradient: "bg-gradient-to-br from-orange-300 to-red-400" },
    ],
  },
];

const Home = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* Header sticky */}
      <div className="sticky top-0 z-10 bg-white">
        {/* Navbar: logo | tabs (desktop) | menú usuario */}
        <Navbar />
        {/* SearchBar: pill en mobile, expandido en desktop */}
        <SearchBar />
        {/* CategoryTabs solo en mobile (en desktop van dentro del Navbar) */}
        <div className="md:hidden">
          <CategoryTabs />
        </div>
      </div>

      {/* Secciones de alojamientos */}
      <div className="divide-y divide-gray-100">
        {sections.map((section) => (
          <ListingSection key={section.id} section={section} />
        ))}
      </div>
    </main>
  );
};

export default Home;