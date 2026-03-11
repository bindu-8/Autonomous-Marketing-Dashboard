import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  suffix?: string;
}

export function MetricCard({ title, value, change, icon, suffix }: MetricCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="glass-card rounded-lg p-5 hover:glow-primary transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <span className="text-muted-foreground text-sm font-medium">{title}</span>
        <div className="p-2 rounded-md bg-primary/10 text-primary">{icon}</div>
      </div>
      <div className="space-y-1">
        <p className="font-heading text-3xl font-bold tracking-tight">
          {value}
          {suffix && <span className="text-lg text-muted-foreground ml-1">{suffix}</span>}
        </p>
        <div className={`flex items-center gap-1 text-sm ${isPositive ? "text-success" : "text-destructive"}`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="font-medium">{isPositive ? "+" : ""}{change}%</span>
          <span className="text-muted-foreground">vs last month</span>
        </div>
      </div>
    </div>
  );
}
