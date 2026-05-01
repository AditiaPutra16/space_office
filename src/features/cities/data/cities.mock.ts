import { officeSpaces } from "@/features/offices/data/officeSpace.mock";
import { City } from "../types/city.types";

const cityNames = [
  "Jakarta Pusat",
  "Jakarta Selatan",
  "Jakarta Utara",
  "Jakarta Barat",
  "Jakarta Timur",
  "Bandung",
  "Surabaya",  
  "Bekasi",
  "Depok",
  "Tangerang",
  "Bogor",
];

export const cities: City[] = cityNames.map((name, index) => {
  const officeCount = officeSpaces.filter(
    (space) => space.location === name,
  ).length;
  return {
    id: index + 1,
    name,
    officeCount: officeCount,
    image: `/assets/images/thumbnails/thumbnails-${(index % 3) + 1}.png`,
    slug: name.toLowerCase().replace(/ /g, "-"),
  };
});
