import { supabase } from "@/integrations/supabase/client";

export async function seedDemoData(userId: string) {
  // Traffic metrics — last 8 months
  const months = ["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08"];
  const trafficData = months.map((m, i) => ({
    user_id: userId,
    date: `${m}-15`,
    organic_visitors: 4200 + i * 600,
    paid_visitors: 2100 + i * 200,
    social_visitors: 1800 + i * 350,
    email_visitors: 800 + i * 100,
    direct_visitors: 400 + i * 50,
    conversion_rate: 2.8 + i * 0.15,
    revenue: 12000 + i * 4000,
  }));

  const keywordsData = [
    { user_id: userId, keyword: "ai marketing tools", position: 3, previous_position: 5, search_volume: 12400 },
    { user_id: userId, keyword: "autonomous marketing", position: 5, previous_position: 9, search_volume: 8100 },
    { user_id: userId, keyword: "marketing automation AI", position: 8, previous_position: 7, search_volume: 6800 },
    { user_id: userId, keyword: "predictive analytics marketing", position: 12, previous_position: 12, search_volume: 5200 },
    { user_id: userId, keyword: "AI content strategy", position: 15, previous_position: 21, search_volume: 4700 },
  ];

  const today = new Date().toISOString().split("T")[0];
  const socialData = [
    { user_id: userId, platform: "instagram", likes: 8400, comments: 1200, shares: 640, date: today },
    { user_id: userId, platform: "twitter", likes: 5200, comments: 890, shares: 1100, date: today },
    { user_id: userId, platform: "linkedin", likes: 3800, comments: 620, shares: 450, date: today },
    { user_id: userId, platform: "tiktok", likes: 12000, comments: 2400, shares: 1800, date: today },
    { user_id: userId, platform: "facebook", likes: 2100, comments: 380, shares: 290, date: today },
  ];

  const insightsData = [
    { user_id: userId, type: "opportunity", title: "Blog content gap detected", description: "Competitors are ranking for 23 keywords you're not targeting. Estimated traffic potential: +4,200/mo.", action_label: "View Keywords" },
    { user_id: userId, type: "alert", title: "Social engagement dropping", description: "Instagram engagement rate fell 18% this week. Video content is outperforming static posts 3:1.", action_label: "Adjust Strategy" },
    { user_id: userId, type: "success", title: "Email campaign outperforming", description: "Your 'Product Launch' sequence has a 42% open rate — 2.3× above industry average.", action_label: "Scale Campaign" },
  ];

  const campaignsData = [
    { user_id: userId, name: "Spring Product Launch", channel: "email", status: "active", budget: 5000, spent: 3200 },
    { user_id: userId, name: "SEO Content Push", channel: "organic", status: "active", budget: 2000, spent: 1100 },
    { user_id: userId, name: "Instagram Ads Q1", channel: "social", status: "completed", budget: 8000, spent: 7800 },
  ];

  await Promise.all([
    supabase.from("traffic_metrics").upsert(trafficData as any, { onConflict: "user_id,date" }),
    supabase.from("keywords").upsert(keywordsData as any, { onConflict: "user_id,keyword" }),
    supabase.from("social_metrics").upsert(socialData as any, { onConflict: "user_id,platform,date" }),
    supabase.from("ai_insights").insert(insightsData as any),
    supabase.from("campaigns").insert(campaignsData as any),
  ]);
}
