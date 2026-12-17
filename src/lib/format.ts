import { services, type Service } from "../data/site";

const gbp = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;

export function priceRange(s: Pick<Service, "from" | "to">): string {
  if (s.from === 0 && s.to === 0) return "No charge";
  if (s.from === s.to) return gbp(s.from);
  return `${gbp(s.from)} to ${gbp(s.to)}`;
}

export const allServices = services.flatMap((g) => g.items.map((s) => ({ ...s, group: g.name })));

export function byCode(code: string) {
  return allServices.find((s) => s.code === code);
}

// "07:30" becomes "7.30am"
export function clock(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m ? `${hour}.${String(m).padStart(2, "0")}${suffix}` : `${hour}${suffix}`;
}
