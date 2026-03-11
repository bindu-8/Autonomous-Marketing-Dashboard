import { Bot, Sparkles, AlertTriangle, TrendingUp } from "lucide-react";

interface AiInsight {
  id: string;
  type: "opportunity" | "alert" | "success";
  title: string;
  description: string;
  action_label: string | null;
}

const fallbackInsights: AiInsight[] = [
  { id: "1", type: "opportunity", title: "Blog content gap detected", description: "Competitors are ranking for 23 keywords you're not targeting. Estimated traffic potential: +4,200/mo.", action_label: "View Keywords" },
  { id: "2", type: "alert", title: "Social engagement dropping", description: "Instagram engagement rate fell 18% this week. Video content is outperforming static posts 3:1.", action_label: "Adjust Strategy" },
  { id: "3", type: "success", title: "Email campaign outperforming", description: "Your 'Product Launch' sequence has a 42% open rate — 2.3× above industry average.", action_label: "Scale Campaign" },
];

const typeStyles = {
  opportunity: "border-l-primary bg-primary/5",
  alert: "border-l-warning bg-warning/5",
  success: "border-l-success bg-success/5",
};

const iconMap = {
  opportunity: <Sparkles className="w-4 h-4" />,
  alert: <AlertTriangle className="w-4 h-4" />,
  success: <TrendingUp className="w-4 h-4" />,
};

const iconStyles = {
  opportunity: "text-primary",
  alert: "text-warning",
  success: "text-success",
};

export function AIInsights({ data }: { data?: AiInsight[] }) {
  const insights = data && data.length > 0 ? data : fallbackInsights;

  return (
    <div className="glass-card rounded-lg p-6">
      <div className="flex items-center gap-2 mb-5">
        <Bot className="w-5 h-5 text-primary" />
        <h3 className="font-heading text-lg font-semibold">AI Insights</h3>
        <span className="ml-auto text-xs text-muted-foreground animate-pulse-glow flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          Live
        </span>
      </div>
      <div className="space-y-3">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className={`border-l-2 rounded-r-md p-4 ${typeStyles[insight.type]} transition-all hover:translate-x-1`}
          >
            <div className="flex items-start gap-3">
              <span className={`mt-0.5 ${iconStyles[insight.type]}`}>{iconMap[insight.type]}</span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{insight.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
                {insight.action_label && (
                  <button className="text-xs text-primary font-medium mt-2 hover:underline">
                    {insight.action_label} →
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
