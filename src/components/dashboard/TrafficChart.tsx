import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface TrafficRow {
  date: string;
  organic_visitors: number;
  paid_visitors: number;
  social_visitors: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="glass-card rounded-md p-3 text-sm space-y-1">
      <p className="font-heading font-semibold text-foreground">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: <span className="font-medium">{entry.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
};

// Fallback data when DB is empty
const fallbackData = [
  { month: "Jan", organic: 4200, paid: 2100, social: 1800 },
  { month: "Feb", organic: 4800, paid: 2400, social: 2200 },
  { month: "Mar", organic: 5100, paid: 2000, social: 2600 },
  { month: "Apr", organic: 5600, paid: 2800, social: 2400 },
  { month: "May", organic: 6200, paid: 3100, social: 3200 },
  { month: "Jun", organic: 7100, paid: 3400, social: 3800 },
  { month: "Jul", organic: 7800, paid: 3200, social: 4100 },
  { month: "Aug", organic: 8400, paid: 3800, social: 4600 },
];

export function TrafficChart({ data }: { data?: TrafficRow[] }) {
  const chartData = data && data.length > 0
    ? data.map((d) => ({
        month: new Date(d.date).toLocaleString("default", { month: "short" }),
        organic: d.organic_visitors,
        paid: d.paid_visitors,
        social: d.social_visitors,
      }))
    : fallbackData;

  return (
    <div className="glass-card rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading text-lg font-semibold">Traffic Overview</h3>
          <p className="text-sm text-muted-foreground">Visitors by acquisition channel</p>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-chart-1" /> Organic
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-chart-2" /> Paid
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-chart-3" /> Social
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="gradOrganic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(168, 80%, 50%)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="hsl(168, 80%, 50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradPaid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(260, 70%, 60%)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="hsl(260, 70%, 60%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradSocial" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(38, 92%, 55%)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="hsl(38, 92%, 55%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 15%, 16%)" />
          <XAxis dataKey="month" tick={{ fill: "hsl(220, 12%, 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "hsl(220, 12%, 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="organic" name="Organic" stroke="hsl(168, 80%, 50%)" fill="url(#gradOrganic)" strokeWidth={2} />
          <Area type="monotone" dataKey="paid" name="Paid" stroke="hsl(260, 70%, 60%)" fill="url(#gradPaid)" strokeWidth={2} />
          <Area type="monotone" dataKey="social" name="Social" stroke="hsl(38, 92%, 55%)" fill="url(#gradSocial)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
