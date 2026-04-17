export type CostOfLiving = {
  name: string;
  slug: string;
  avgRent1BR: number;
  avgRent3BR: number;
  foodIndex: number;
  transportMonthly: number;
  utilitiesMonthly: number;
  overallIndex: number;
};

export const counties: CostOfLiving[] = [
  { name: "Nairobi", slug: "nairobi", avgRent1BR: 25000, avgRent3BR: 60000, foodIndex: 100, transportMonthly: 5000, utilitiesMonthly: 6000, overallIndex: 100 },
  { name: "Mombasa", slug: "mombasa", avgRent1BR: 15000, avgRent3BR: 38000, foodIndex: 90, transportMonthly: 3500, utilitiesMonthly: 5000, overallIndex: 82 },
  { name: "Kisumu", slug: "kisumu", avgRent1BR: 10000, avgRent3BR: 25000, foodIndex: 82, transportMonthly: 2800, utilitiesMonthly: 4000, overallIndex: 70 },
  { name: "Nakuru", slug: "nakuru", avgRent1BR: 9000, avgRent3BR: 22000, foodIndex: 80, transportMonthly: 2500, utilitiesMonthly: 3800, overallIndex: 67 },
  { name: "Eldoret", slug: "eldoret", avgRent1BR: 8500, avgRent3BR: 20000, foodIndex: 78, transportMonthly: 2400, utilitiesMonthly: 3600, overallIndex: 65 },
  { name: "Thika", slug: "thika", avgRent1BR: 9500, avgRent3BR: 23000, foodIndex: 84, transportMonthly: 2600, utilitiesMonthly: 4200, overallIndex: 70 },
  { name: "Malindi", slug: "malindi", avgRent1BR: 7000, avgRent3BR: 17000, foodIndex: 74, transportMonthly: 2000, utilitiesMonthly: 3200, overallIndex: 59 },
  { name: "Kisii", slug: "kisii", avgRent1BR: 6000, avgRent3BR: 14000, foodIndex: 72, transportMonthly: 1800, utilitiesMonthly: 2800, overallIndex: 55 },
  { name: "Nyeri", slug: "nyeri", avgRent1BR: 7500, avgRent3BR: 18000, foodIndex: 76, transportMonthly: 2200, utilitiesMonthly: 3400, overallIndex: 61 },
  { name: "Machakos", slug: "machakos", avgRent1BR: 7000, avgRent3BR: 16000, foodIndex: 75, transportMonthly: 2100, utilitiesMonthly: 3200, overallIndex: 59 },
  { name: "Meru", slug: "meru", avgRent1BR: 7000, avgRent3BR: 16000, foodIndex: 73, transportMonthly: 2000, utilitiesMonthly: 3000, overallIndex: 57 },
  { name: "Kericho", slug: "kericho", avgRent1BR: 5500, avgRent3BR: 13000, foodIndex: 70, transportMonthly: 1700, utilitiesMonthly: 2600, overallIndex: 53 },
  { name: "Thika", slug: "thika-town", avgRent1BR: 9500, avgRent3BR: 22000, foodIndex: 83, transportMonthly: 2600, utilitiesMonthly: 4000, overallIndex: 69 },
  { name: "Embu", slug: "embu", avgRent1BR: 6000, avgRent3BR: 14000, foodIndex: 72, transportMonthly: 1900, utilitiesMonthly: 2800, overallIndex: 55 },
  { name: "Kakamega", slug: "kakamega", avgRent1BR: 5500, avgRent3BR: 13000, foodIndex: 69, transportMonthly: 1700, utilitiesMonthly: 2500, overallIndex: 52 },
  { name: "Bungoma", slug: "bungoma", avgRent1BR: 5000, avgRent3BR: 12000, foodIndex: 68, transportMonthly: 1600, utilitiesMonthly: 2400, overallIndex: 51 },
  { name: "Kitale", slug: "kitale", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 67, transportMonthly: 1500, utilitiesMonthly: 2300, overallIndex: 49 },
  { name: "Garissa", slug: "garissa", avgRent1BR: 5000, avgRent3BR: 11500, foodIndex: 68, transportMonthly: 1600, utilitiesMonthly: 2200, overallIndex: 50 },
  { name: "Wajir", slug: "wajir", avgRent1BR: 4000, avgRent3BR: 9000, foodIndex: 65, transportMonthly: 1400, utilitiesMonthly: 2000, overallIndex: 45 },
  { name: "Mandera", slug: "mandera", avgRent1BR: 4000, avgRent3BR: 9000, foodIndex: 65, transportMonthly: 1400, utilitiesMonthly: 2000, overallIndex: 45 },
  { name: "Isiolo", slug: "isiolo", avgRent1BR: 4500, avgRent3BR: 10000, foodIndex: 66, transportMonthly: 1500, utilitiesMonthly: 2100, overallIndex: 47 },
  { name: "Marsabit", slug: "marsabit", avgRent1BR: 4000, avgRent3BR: 9000, foodIndex: 64, transportMonthly: 1400, utilitiesMonthly: 1900, overallIndex: 44 },
  { name: "Turkana", slug: "turkana", avgRent1BR: 4500, avgRent3BR: 10000, foodIndex: 63, transportMonthly: 1300, utilitiesMonthly: 1800, overallIndex: 43 },
  { name: "West Pokot", slug: "west-pokot", avgRent1BR: 4000, avgRent3BR: 9000, foodIndex: 62, transportMonthly: 1200, utilitiesMonthly: 1800, overallIndex: 42 },
  { name: "Samburu", slug: "samburu", avgRent1BR: 4000, avgRent3BR: 9000, foodIndex: 62, transportMonthly: 1200, utilitiesMonthly: 1800, overallIndex: 42 },
  { name: "Trans Nzoia", slug: "trans-nzoia", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 67, transportMonthly: 1500, utilitiesMonthly: 2200, overallIndex: 49 },
  { name: "Uasin Gishu", slug: "uasin-gishu", avgRent1BR: 8500, avgRent3BR: 20000, foodIndex: 78, transportMonthly: 2400, utilitiesMonthly: 3600, overallIndex: 65 },
  { name: "Elgeyo-Marakwet", slug: "elgeyo-marakwet", avgRent1BR: 4500, avgRent3BR: 10000, foodIndex: 65, transportMonthly: 1400, utilitiesMonthly: 2000, overallIndex: 46 },
  { name: "Nandi", slug: "nandi", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 67, transportMonthly: 1500, utilitiesMonthly: 2200, overallIndex: 49 },
  { name: "Baringo", slug: "baringo", avgRent1BR: 4500, avgRent3BR: 10000, foodIndex: 65, transportMonthly: 1400, utilitiesMonthly: 2000, overallIndex: 46 },
  { name: "Laikipia", slug: "laikipia", avgRent1BR: 6000, avgRent3BR: 13000, foodIndex: 72, transportMonthly: 1900, utilitiesMonthly: 2800, overallIndex: 54 },
  { name: "Nyandarua", slug: "nyandarua", avgRent1BR: 5500, avgRent3BR: 12000, foodIndex: 70, transportMonthly: 1700, utilitiesMonthly: 2600, overallIndex: 52 },
  { name: "Kirinyaga", slug: "kirinyaga", avgRent1BR: 6000, avgRent3BR: 14000, foodIndex: 73, transportMonthly: 1900, utilitiesMonthly: 3000, overallIndex: 56 },
  { name: "Murang'a", slug: "muranga", avgRent1BR: 6500, avgRent3BR: 15000, foodIndex: 74, transportMonthly: 2000, utilitiesMonthly: 3100, overallIndex: 58 },
  { name: "Kiambu", slug: "kiambu", avgRent1BR: 14000, avgRent3BR: 35000, foodIndex: 92, transportMonthly: 4000, utilitiesMonthly: 5500, overallIndex: 85 },
  { name: "Turkana", slug: "turkana-county", avgRent1BR: 4500, avgRent3BR: 10000, foodIndex: 63, transportMonthly: 1300, utilitiesMonthly: 1800, overallIndex: 43 },
  { name: "Kajiado", slug: "kajiado", avgRent1BR: 12000, avgRent3BR: 30000, foodIndex: 88, transportMonthly: 3500, utilitiesMonthly: 5000, overallIndex: 80 },
  { name: "Makueni", slug: "makueni", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 67, transportMonthly: 1500, utilitiesMonthly: 2200, overallIndex: 49 },
  { name: "Kitui", slug: "kitui", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 66, transportMonthly: 1500, utilitiesMonthly: 2100, overallIndex: 48 },
  { name: "Tana River", slug: "tana-river", avgRent1BR: 4000, avgRent3BR: 9000, foodIndex: 64, transportMonthly: 1300, utilitiesMonthly: 1900, overallIndex: 44 },
  { name: "Lamu", slug: "lamu", avgRent1BR: 7000, avgRent3BR: 16000, foodIndex: 76, transportMonthly: 2200, utilitiesMonthly: 3400, overallIndex: 61 },
  { name: "Taita-Taveta", slug: "taita-taveta", avgRent1BR: 5500, avgRent3BR: 12000, foodIndex: 70, transportMonthly: 1700, utilitiesMonthly: 2600, overallIndex: 52 },
  { name: "Kwale", slug: "kwale", avgRent1BR: 6000, avgRent3BR: 13000, foodIndex: 72, transportMonthly: 1900, utilitiesMonthly: 2800, overallIndex: 54 },
  { name: "Kilifi", slug: "kilifi", avgRent1BR: 7000, avgRent3BR: 16000, foodIndex: 75, transportMonthly: 2100, utilitiesMonthly: 3200, overallIndex: 59 },
  { name: "Siaya", slug: "siaya", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 67, transportMonthly: 1500, utilitiesMonthly: 2200, overallIndex: 49 },
  { name: "Homa Bay", slug: "homa-bay", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 67, transportMonthly: 1500, utilitiesMonthly: 2200, overallIndex: 49 },
  { name: "Migori", slug: "migori", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 66, transportMonthly: 1500, utilitiesMonthly: 2100, overallIndex: 48 },
  { name: "Nyamira", slug: "nyamira", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 66, transportMonthly: 1500, utilitiesMonthly: 2100, overallIndex: 48 },
  { name: "Bomet", slug: "bomet", avgRent1BR: 4500, avgRent3BR: 10000, foodIndex: 65, transportMonthly: 1400, utilitiesMonthly: 2000, overallIndex: 46 },
  { name: "Narok", slug: "narok", avgRent1BR: 5500, avgRent3BR: 12000, foodIndex: 69, transportMonthly: 1700, utilitiesMonthly: 2500, overallIndex: 52 },
  { name: "Vihiga", slug: "vihiga", avgRent1BR: 5000, avgRent3BR: 11000, foodIndex: 67, transportMonthly: 1500, utilitiesMonthly: 2200, overallIndex: 49 },
];

// Remove any duplicate slugs and keep unique 47 counties
const seenSlugs = new Set<string>();
export const uniqueCounties: CostOfLiving[] = counties.filter((c) => {
  if (seenSlugs.has(c.slug)) return false;
  seenSlugs.add(c.slug);
  return true;
});

export function getCounty(slug: string): CostOfLiving | undefined {
  return uniqueCounties.find((c) => c.slug === slug);
}

export function getAllCountySlugs(): string[] {
  return uniqueCounties.map((c) => c.slug);
}

export function getTopCountiesByCost(): CostOfLiving[] {
  return [...uniqueCounties].sort((a, b) => b.overallIndex - a.overallIndex);
}
