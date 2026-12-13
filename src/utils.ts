// Links must include the /portfolio-site base. Always build internal links with
// url("/about/") instead of writing "/about/" by hand.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export function url(path: string): string {
  return `${base}/${path.replace(/^\//, "")}`;
}

export const statusLabel: Record<string, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  "in-design": "In design",
  planned: "Planned",
};
