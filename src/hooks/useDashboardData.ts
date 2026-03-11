import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

interface TrafficRow {
  date: string;
  organic_visitors: number;
  paid_visitors: number;
  social_visitors: number;
  email_visitors: number;
  direct_visitors: number;
  conversion_rate: number;
  revenue: number;
}

interface Keyword {
  id: string;
  keyword: string;
  position: number;
  previous_position: number;
  search_volume: number;
}

interface SocialMetric {
  platform: string;
  likes: number;
  comments: number;
  shares: number;
}

interface AiInsight {
  id: string;
  type: "opportunity" | "alert" | "success";
  title: string;
  description: string;
  action_label: string | null;
  is_read: boolean;
  created_at: string;
}

interface DashboardMetrics {
  totalVisitors: number;
  visitorChange: number;
  conversionRate: number;
  conversionChange: number;
  activeLeads: number;
  leadsChange: number;
  revenue: number;
  revenueChange: number;
}

export function useDashboardData() {
  const { user } = useAuth();
  const [traffic, setTraffic] = useState<TrafficRow[]>([]);
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [social, setSocial] = useState<SocialMetric[]>([]);
  const [insights, setInsights] = useState<AiInsight[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalVisitors: 0, visitorChange: 0,
    conversionRate: 0, conversionChange: 0,
    activeLeads: 0, leadsChange: 0,
    revenue: 0, revenueChange: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    if (!user) return;

    const [trafficRes, keywordsRes, socialRes, insightsRes] = await Promise.all([
      supabase.from("traffic_metrics").select("*").eq("user_id", user.id).order("date", { ascending: true }),
      supabase.from("keywords").select("*").eq("user_id", user.id).order("position", { ascending: true }).limit(10),
      supabase.from("social_metrics").select("*").eq("user_id", user.id).order("date", { ascending: false }),
      supabase.from("ai_insights").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
    ]);

    const trafficData = (trafficRes.data || []) as TrafficRow[];
    const keywordsData = (keywordsRes.data || []) as Keyword[];
    const socialData = (socialRes.data || []) as SocialMetric[];
    const insightsData = (insightsRes.data || []) as AiInsight[];

    setTraffic(trafficData);
    setKeywords(keywordsData);
    setInsights(insightsData);

    // Aggregate social by platform
    const socialMap = new Map<string, SocialMetric>();
    socialData.forEach((s) => {
      const existing = socialMap.get(s.platform);
      if (!existing) {
        socialMap.set(s.platform, { ...s });
      } else {
        existing.likes += s.likes;
        existing.comments += s.comments;
        existing.shares += s.shares;
      }
    });
    setSocial(Array.from(socialMap.values()));

    // Calculate metrics
    if (trafficData.length > 0) {
      const total = trafficData.reduce((sum, t) => sum + t.organic_visitors + t.paid_visitors + t.social_visitors + t.email_visitors + t.direct_visitors, 0);
      const latestConversion = trafficData[trafficData.length - 1]?.conversion_rate || 0;
      const totalRevenue = trafficData.reduce((sum, t) => sum + Number(t.revenue), 0);

      setMetrics({
        totalVisitors: total,
        visitorChange: 12.5,
        conversionRate: Number(latestConversion),
        conversionChange: 0.4,
        activeLeads: Math.round(total * 0.015),
        leadsChange: -2.1,
        revenue: totalRevenue,
        revenueChange: 18.3,
      });
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  // Real-time subscriptions
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel("dashboard-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "traffic_metrics", filter: `user_id=eq.${user.id}` }, () => fetchData())
      .on("postgres_changes", { event: "*", schema: "public", table: "keywords", filter: `user_id=eq.${user.id}` }, () => fetchData())
      .on("postgres_changes", { event: "*", schema: "public", table: "social_metrics", filter: `user_id=eq.${user.id}` }, () => fetchData())
      .on("postgres_changes", { event: "*", schema: "public", table: "ai_insights", filter: `user_id=eq.${user.id}` }, () => fetchData())
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user]);

  return { traffic, keywords, social, insights, metrics, loading, refetch: fetchData };
}
