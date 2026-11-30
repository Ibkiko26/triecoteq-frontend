export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return entities[character];
  });
}

export function projectHref(id: string): string {
  return `/projects/${encodeURIComponent(id)}`;
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

// Central Bank of Kenya indicative rate for 30 Nov 2026: https://www.centralbank.go.ke/new-rates/
const kesPerUsd = 130.11;
const kesFormatter = new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  currencyDisplay: "code"
});

export const kesEstimateNote = `KES estimates use the 30 Nov 2026 reference rate of KES ${kesPerUsd} per USD.`;

export function formatKesFromUsd(value: number): string {
  return kesFormatter.format(value * kesPerUsd);
}
