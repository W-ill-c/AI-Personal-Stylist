export interface Outfit {
  title: string;
  upper: { name: string; link: string }[];
  lower: { name: string; link: string }[];
  accessories: { name: string; link: string }[];
  description: string;
  cost: string;
}