const SECTOR_COLORS = {
  "Education": "text-blue-600",
  "Cultural Sector": "text-orange-500",
  "Photography": "text-blue-900",
  "Charity": "text-red-600",
  "Nature & Environment": "text-green-600",
  "Blood Bank": "text-red-600",
  "Medical": "text-sky-500",
};

export function sectorColorClass(name) {
  if (SECTOR_COLORS[name]) return SECTOR_COLORS[name];
  if (/club/i.test(name)) return "text-black";
  return "text-secondary";
}
