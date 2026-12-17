export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

export function daysUntil(date: string | Date): number {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diff = d.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getMatchColor(percentage: number): string {
  if (percentage >= 80) return "text-emerald-600 bg-emerald-50";
  if (percentage >= 60) return "text-blue-600 bg-blue-50";
  if (percentage >= 40) return "text-amber-600 bg-amber-50";
  return "text-zinc-500 bg-zinc-100";
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    interested: "bg-zinc-100 text-zinc-700",
    saved: "bg-blue-50 text-blue-700",
    planning: "bg-indigo-50 text-indigo-700",
    "in-progress": "bg-amber-50 text-amber-700",
    submitted: "bg-purple-50 text-purple-700",
    "awaiting-results": "bg-cyan-50 text-cyan-700",
    awarded: "bg-emerald-50 text-emerald-700",
    "not-awarded": "bg-red-50 text-red-700",
  };
  return colors[status] || "bg-zinc-100 text-zinc-700";
}
