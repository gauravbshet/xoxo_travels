/* Cities for "Find My Travel Partner": names the detected place and lets people
   pick a location by hand, with no outside geocoding service. Public centre
   points only; a person's own coordinates are never stored here. */

export const cities = [
  { key: "mumbai", name: "Mumbai", lat: 19.076, lng: 72.8777 }, { key: "delhi", name: "Delhi", lat: 28.6139, lng: 77.209 },
  { key: "bengaluru", name: "Bengaluru", lat: 12.9716, lng: 77.5946 }, { key: "hyderabad", name: "Hyderabad", lat: 17.385, lng: 78.4867 },
  { key: "chennai", name: "Chennai", lat: 13.0827, lng: 80.2707 }, { key: "kolkata", name: "Kolkata", lat: 22.5726, lng: 88.3639 },
  { key: "pune", name: "Pune", lat: 18.5204, lng: 73.8567 }, { key: "ahmedabad", name: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
  { key: "jaipur", name: "Jaipur", lat: 26.9124, lng: 75.7873 }, { key: "lucknow", name: "Lucknow", lat: 26.8467, lng: 80.9462 },
  { key: "chandigarh", name: "Chandigarh", lat: 30.7333, lng: 76.7794 }, { key: "bhopal", name: "Bhopal", lat: 23.2599, lng: 77.4126 },
  { key: "indore", name: "Indore", lat: 22.7196, lng: 75.8577 }, { key: "nagpur", name: "Nagpur", lat: 21.1458, lng: 79.0882 },
  { key: "surat", name: "Surat", lat: 21.1702, lng: 72.8311 }, { key: "kochi", name: "Kochi", lat: 9.9312, lng: 76.2673 },
  { key: "thiruvananthapuram", name: "Thiruvananthapuram", lat: 8.5241, lng: 76.9366 }, { key: "coimbatore", name: "Coimbatore", lat: 11.0168, lng: 76.9558 },
  { key: "mangaluru", name: "Mangaluru", lat: 12.9141, lng: 74.856 }, { key: "mysuru", name: "Mysuru", lat: 12.2958, lng: 76.6394 },
  { key: "goa", name: "Panaji (Goa)", lat: 15.4909, lng: 73.8278 }, { key: "visakhapatnam", name: "Visakhapatnam", lat: 17.6868, lng: 83.2185 },
  { key: "bhubaneswar", name: "Bhubaneswar", lat: 20.2961, lng: 85.8245 }, { key: "patna", name: "Patna", lat: 25.5941, lng: 85.1376 },
  { key: "guwahati", name: "Guwahati", lat: 26.1445, lng: 91.7362 }, { key: "ranchi", name: "Ranchi", lat: 23.3441, lng: 85.3096 },
  { key: "dehradun", name: "Dehradun", lat: 30.3165, lng: 78.0322 }, { key: "shimla", name: "Shimla", lat: 31.1048, lng: 77.1734 },
  { key: "srinagar", name: "Srinagar", lat: 34.0837, lng: 74.7973 }, { key: "amritsar", name: "Amritsar", lat: 31.634, lng: 74.8723 },
  { key: "udaipur", name: "Udaipur", lat: 24.5854, lng: 73.7125 }, { key: "varanasi", name: "Varanasi", lat: 25.3176, lng: 82.9739 },
  { key: "vadodara", name: "Vadodara", lat: 22.3072, lng: 73.1812 }, { key: "nashik", name: "Nashik", lat: 19.9975, lng: 73.7898 },
  { key: "madurai", name: "Madurai", lat: 9.9252, lng: 78.1198 }, { key: "raipur", name: "Raipur", lat: 21.2514, lng: 81.6296 },
] as const;

export type City = (typeof cities)[number];

export const cityByKey = (key: string | undefined) => cities.find((c) => c.key === key);

/** The listed city nearest to a point, or null when none is within `maxKm`. */
export function nearestCity(p: { lat: number; lng: number }, dist: (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => number, maxKm = 120): City | null {
  let best: City | null = null, bestKm = maxKm;
  for (const c of cities) { const km = dist(p, c); if (km <= bestKm) { best = c; bestKm = km; } }
  return best;
}
