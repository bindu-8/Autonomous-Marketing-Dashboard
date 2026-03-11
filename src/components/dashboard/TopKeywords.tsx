import { Search, ArrowUp, ArrowDown, Minus } from "lucide-react";

interface Keyword {
  id: string;
  keyword: string;
  position: number;
  previous_position: number;
  search_volume: number;
}

const fallbackKeywords: Keyword[] = [
  { id: "1", keyword: "ai marketing tools", position: 3, previous_position: 5, search_volume: 12400 },
  { id: "2", keyword: "autonomous marketing", position: 5, previous_position: 9, search_volume: 8100 },
  { id: "3", keyword: "marketing automation AI", position: 8, previous_position: 7, search_volume: 6800 },
  { id: "4", keyword: "predictive analytics marketing", position: 12, previous_position: 12, search_volume: 5200 },
  { id: "5", keyword: "AI content strategy", position: 15, previous_position: 21, search_volume: 4700 },
];

export function TopKeywords({ data }: { data?: Keyword[] }) {
  const keywords = data && data.length > 0 ? data : fallbackKeywords;

  return (
    <div className="glass-card rounded-lg p-6">
      <div className="flex items-center gap-2 mb-5">
        <Search className="w-5 h-5 text-primary" />
        <h3 className="font-heading text-lg font-semibold">Top Keywords</h3>
      </div>
      <div className="space-y-1">
        <div className="grid grid-cols-[1fr_60px_70px_80px] gap-2 text-xs text-muted-foreground px-2 pb-2">
          <span>Keyword</span>
          <span className="text-right">Pos.</span>
          <span className="text-right">Change</span>
          <span className="text-right">Volume</span>
        </div>
        {keywords.map((kw) => {
          const change = kw.previous_position - kw.position;
          return (
            <div
              key={kw.id}
              className="grid grid-cols-[1fr_60px_70px_80px] gap-2 items-center px-2 py-2.5 rounded-md hover:bg-secondary/50 transition-colors text-sm"
            >
              <span className="font-medium truncate">{kw.keyword}</span>
              <span className="text-right font-heading font-bold text-primary">#{kw.position}</span>
              <span className="text-right flex items-center justify-end gap-1">
                {change > 0 && <ArrowUp className="w-3 h-3 text-success" />}
                {change < 0 && <ArrowDown className="w-3 h-3 text-destructive" />}
                {change === 0 && <Minus className="w-3 h-3 text-muted-foreground" />}
                <span className={change > 0 ? "text-success" : change < 0 ? "text-destructive" : "text-muted-foreground"}>
                  {change > 0 ? `+${change}` : change === 0 ? "—" : change}
                </span>
              </span>
              <span className="text-right text-muted-foreground">{(kw.search_volume / 1000).toFixed(1)}K</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
