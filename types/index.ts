export interface Listing {
  id: string;
  title: string;
  price: number;
  nights: number;
  rating: number;
  gradient: string;
  lat?: number;
  lng?: number;
}

export interface Room extends Listing {
  location: string;
  summary: string;
  guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  hostName: string;
  hostYears: number;
  reviewCount: number;
  amenities: string[];
}

export interface Section {
  id: string;
  title: string;
  listings: Listing[];
}
