import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Share2 } from "lucide-react";

interface SocialMetric {
  platform: string;
  likes: number;
  comments: number;
  shares: number;
}

const fallbackData: SocialMetric[] = [
  { platform: "instagram", likes: 8400, comments: 1200, shares: 640 },
  { platform: "twitter", likes: 5200, comments: 890, shares: 1100 },
  { platform: "linkedin", likes: 3800, comments: 620, shares: 450 },
  { platform: "tiktok", likes: 12000, comments: 2400, shares: 1800 },
  { platform: "facebook", likes: 2100, comments: 380, shares: 290 },
];

export function SocialEngagement({ data }: { data?: SocialMetric[] }) {
  const chartData = (data && data.length > 0 ? data : fallbackData).map((d) => ({
    ...d,
    platform: d.platform.charAt(0).toUpperCase() + d.platform.slice(1),
  }));

  return (
    <div className="glass-card rounded-lg p-6">
      <div className="flex items-center gap-2 mb-1">
        <Share2 className="w-5 h-5 text-primary" />
        <h3 className="font-heading text-lg font-semibold">Social Engagement</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-5">Interactions by platform</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} barGap={2}>
          <XAxis dataKey="platform" tick={{ fill: "hsl(220, 12%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "hsl(220, 12%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "hsl(225, 22%, 9%)",
              border: "1px solid hsl(225, 15%, 16%)",
              borderRadius: "6px",
              fontSize: "12px",
            }}
          />
          <Bar dataKey="likes" name="Likes" fill="hsl(168, 80%, 50%)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="comments" name="Comments" fill="hsl(260, 70%, 60%)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="shares" name="Shares" fill="hsl(38, 92%, 55%)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
