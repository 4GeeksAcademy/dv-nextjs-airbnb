# Contexto del Proyecto: Airbnb Clone

## Objetivo de Interfaz
Construir una experiencia tipo Airbnb enfocada en mobile-first para descubrir alojamientos, explorar resultados en catálogo y consultar el detalle completo de una habitación antes de reservar.

## Usuario Objetivo
- Viajero digital que navega principalmente desde móvil.
- Necesita comparar opciones rápidamente por precio, ubicación y valoración.
- Espera navegación fluida sin recargas entre vistas.

## Rutas Implementadas
- `/`: Home de descubrimiento.
- `/catalog`: Catálogo de resultados con ordenación y mapa visual.
- `/rooms/[id]`: Detalle de habitación con carga simulada.

## Componentes Reales de la UI
- `Navbar`: encabezado superior con marca, categorías (desktop) y acciones de usuario.
- `SearchBar`: buscador compacto en móvil y expandido en desktop.
- `CategoryTabs`: tabs activas por categoría (`useState`).
- `ListingSection`: bloques temáticos de listados en Home.
- `ListingCard`: tarjeta reutilizable en Home y Catálogo.
- `MapPlaceholder`: visual de mapa con pines de precio.
- `RoomHeader`: cabecera del alojamiento (título, rating, reseñas, ubicación).
- `RoomHostInfo`: información del anfitrión.
- `RoomGallery`: galería con navegación anterior/siguiente y miniaturas.
- `RoomAmenities`: grid de amenidades (icono + etiqueta).
- `RoomBookingCard`: resumen de reserva, fechas, huéspedes y CTA.
- `RoomLoadingState`: skeleton de carga para detalle.

## Especificaciones Derivadas de Capturas
- La Home prioriza scroll vertical de secciones y tarjetas compactas.
- El header permanece fijo para mantener accesible navegación y búsqueda.
- En desktop, categorías migran al navbar y el buscador se expande.
- Catálogo usa grid de tarjetas y panel lateral de mapa en desktop.
- Detalle debe incluir 5 bloques: galería, cabecera, anfitrión, amenidades, reserva.
- Estética limpia con fondo blanco, bordes suaves y CTA principal en `#FF385C`.

## Comportamiento de Datos y Estado
- Carga simulada con `useEffect + setTimeout` en:
  - `app/catalog/page.tsx`
  - `app/rooms/[id]/page.tsx`
- Estados con `useState` en casos distintos:
  - categoría activa (`CategoryTabs`),
  - orden de resultados (`CatalogPage`),
  - índice de galería (`RoomDetailPage`),
  - contador de huéspedes (`RoomDetailPage`).

## Convenciones Técnicas
- Proyecto con Next.js 16 + TypeScript + Tailwind + App Router.
- Navegación interna con `Link`.
- Estilos con clases utilitarias Tailwind (sin `style={{}}`).
- Componentes funcionales definidos con `const`.
- Tipos principales en `types/index.ts` (`Listing`, `Room`, `Section`).
