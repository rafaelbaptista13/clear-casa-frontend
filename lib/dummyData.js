// Dummy data used by the demo UI.
// Later, you can swap this with a call to the backend endpoints.

export const masterListings = [
  {
    id: "ml_aveiro_001",
    title: "T2 Renovado com Varanda",
    neighborhood: "Esgueira",
    city: "Aveiro",
    price_range: { min: 145000, max: 165000 },
    bedrooms: 2,
    bathrooms: 1,
    area_sqm: 78,
    imageUrl: "/demo-images/listing-1.svg",
    sourceCount: 8,
    tags: ["Renovado", "Varanda", "Próximo ao Centro"]
  },
  {
    id: "ml_aveiro_002",
    title: "Moradia T3 com Jardim",
    neighborhood: "Aradas",
    city: "Aveiro",
    price_range: { min: 265000, max: 310000 },
    bedrooms: 3,
    bathrooms: 2,
    area_sqm: 140,
    imageUrl: "/demo-images/listing-2.svg",
    sourceCount: 5,
    tags: ["Jardim", "Garagem", "Zona Tranquila"]
  },
  {
    id: "ml_aveiro_003",
    title: "T1 Moderno para Investimento",
    neighborhood: "Vera Cruz",
    city: "Aveiro",
    price_range: { min: 98000, max: 122000 },
    bedrooms: 1,
    bathrooms: 1,
    area_sqm: 54,
    imageUrl: "/demo-images/listing-3.svg",
    sourceCount: 12,
    tags: ["Mobilado", "Investimento", "Transportes"]
  }
];

export const listingsByMasterId = {
  ml_aveiro_001: [
    {
      id: "l_001_a",
      master_listing_id: "ml_aveiro_001",
      address: "Rua das Palmeiras, Esgueira",
      price: 152500,
      area_sqm: 76,
      floor: "2º",
      link: "#",
      source: "idealista"
    },
    {
      id: "l_001_b",
      master_listing_id: "ml_aveiro_001",
      address: "Av. do Centro, Esgueira",
      price: 162900,
      area_sqm: 80,
      floor: "3º",
      link: "#",
      source: "idealista"
    }
  ],
  ml_aveiro_002: [
    {
      id: "l_002_a",
      master_listing_id: "ml_aveiro_002",
      address: "Travessa do Pinhal, Aradas",
      price: 284000,
      area_sqm: 138,
      floor: "R/C",
      link: "#",
      source: "idealista"
    }
  ],
  ml_aveiro_003: [
    {
      id: "l_003_a",
      master_listing_id: "ml_aveiro_003",
      address: "Rua da Estação, Vera Cruz",
      price: 109900,
      area_sqm: 53,
      floor: "R/C",
      link: "#",
      source: "idealista"
    },
    {
      id: "l_003_b",
      master_listing_id: "ml_aveiro_003",
      address: "Rua do Mercado, Vera Cruz",
      price: 118500,
      area_sqm: 55,
      floor: "1º",
      link: "#",
      source: "idealista"
    }
  ]
};

export function formatEuro(value) {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(value);
}

