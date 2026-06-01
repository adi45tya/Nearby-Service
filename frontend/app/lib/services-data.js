export const CATEGORIES = ["Hospital", "ATM", "Shop", "Restaurant", "Pharmacy"];

export const SERVICES = [
  { id: "1", name: "City General Hospital", category: "Hospital", rating: 4.6, lat: 28.6139, lng: 77.209, createdAt: "2024-11-12" },
  { id: "2", name: "HDFC ATM - Connaught", category: "ATM", rating: 4.1, lat: 28.6328, lng: 77.2197, createdAt: "2024-12-01" },
  { id: "3", name: "Apollo Pharmacy", category: "Pharmacy", rating: 4.4, lat: 28.6210, lng: 77.2150, createdAt: "2025-01-08" },
  { id: "4", name: "Spencer's Grocery", category: "Shop", rating: 4.0, lat: 28.6050, lng: 77.2300, createdAt: "2025-01-22" },
  { id: "5", name: "Saket City Hospital", category: "Hospital", rating: 4.7, lat: 28.5245, lng: 77.2066, createdAt: "2025-02-05" },
  { id: "6", name: "SBI ATM - Saket", category: "ATM", rating: 3.9, lat: 28.5280, lng: 77.2100, createdAt: "2025-02-14" },
  { id: "7", name: "Barbeque Nation", category: "Restaurant", rating: 4.5, lat: 28.5500, lng: 77.2500, createdAt: "2025-03-03" },
  { id: "8", name: "Reliance Fresh", category: "Shop", rating: 4.2, lat: 28.6400, lng: 77.2100, createdAt: "2025-03-19" },
  { id: "9", name: "Max Hospital", category: "Hospital", rating: 4.5, lat: 28.5700, lng: 77.2400, createdAt: "2025-04-02" },
  { id: "10", name: "ICICI ATM", category: "ATM", rating: 4.0, lat: 28.6100, lng: 77.2300, createdAt: "2025-04-18" },
  { id: "11", name: "MedPlus Pharmacy", category: "Pharmacy", rating: 4.3, lat: 28.5900, lng: 77.2200, createdAt: "2025-05-01" },
  { id: "12", name: "Big Bazaar", category: "Shop", rating: 4.1, lat: 28.6250, lng: 77.2050, createdAt: "2025-05-15" },
];

export const STATS = {
  total: SERVICES.length,
  hospitals: SERVICES.filter((s) => s.category === "Hospital").length,
  atms: SERVICES.filter((s) => s.category === "ATM").length,
  shops: SERVICES.filter((s) => s.category === "Shop").length,
};

export function haversineKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
