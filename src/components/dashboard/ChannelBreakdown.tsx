import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Organic Search", value: 42, color: "hsl(168, 80%, 50%)" },
  { name: "Paid Ads", value: 24, color: "hsl(260, 70%, 60%)" },
  { name: "Social Media", value: 19, color: "hsl(38, 92%, 55%)" },
  { name: "Email", value: 10, color: "hsl(340, 75%, 55%)" },
  { name: "Direct", value: 5, color: "hsl(200, 80%, 55%)" },
];

export function ChannelBreakdown() {
  return (
    <div className="glass-card rounded-lg p-6">
      <h3 className="font-heading text-lg font-semibold mb-1">Channel Breakdown</h3>
      <p className="text-sm text-muted-foreground mb-4">Traffic distribution by source</p>
      <div className="flex items-center gap-6">
        <ResponsiveContainer width={140} height={140}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={65}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => `${value}%`}
              contentStyle={{
                background: "hsl(225, 22%, 9%)",
                border: "1px solid hsl(225, 15%, 16%)",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2.5">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                <span className="text-muted-foreground">{item.name}</span>
              </span>
              <span className="font-medium">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
