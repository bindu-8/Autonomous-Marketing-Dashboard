import {
  LayoutDashboard,
  Search,
  Share2,
  Mail,
  Settings,
  Bell,
  Globe,
  Zap,
  BarChart3,
  Users,
  LogOut,
  Database,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useDashboardData } from "@/hooks/useDashboardData";
import { seedDemoData } from "@/lib/seedData";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { TrafficChart } from "@/components/dashboard/TrafficChart";
import { AIInsights } from "@/components/dashboard/AIInsights";
import { ChannelBreakdown } from "@/components/dashboard/ChannelBreakdown";
import { TopKeywords } from "@/components/dashboard/TopKeywords";
import { SocialEngagement } from "@/components/dashboard/SocialEngagement";
import { useState } from "react";

const sidebarLinks = [
  { icon: <LayoutDashboard className="w-4 h-4" />, label: "Dashboard", active: true },
  { icon: <Search className="w-4 h-4" />, label: "SEO" },
  { icon: <Share2 className="w-4 h-4" />, label: "Social" },
  { icon: <Mail className="w-4 h-4" />, label: "Email" },
  { icon: <BarChart3 className="w-4 h-4" />, label: "Reports" },
  { icon: <Settings className="w-4 h-4" />, label: "Settings" },
];

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const { traffic, keywords, social, insights, metrics, loading, refetch } = useDashboardData();
  const [seeding, setSeeding] = useState(false);

  const handleSeedData = async () => {
    if (!user) return;
    setSeeding(true);
    await seedDemoData(user.id);
    await refetch();
    setSeeding(false);
  };

  const formatNumber = (n: number) => {
    if (n >= 1000) return (n / 1000).toFixed(1) + "K";
    return n.toString();
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-sidebar px-4 py-6 fixed h-screen">
        <div className="flex items-center gap-2.5 px-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary" />
          </div>
          <span className="font-heading text-lg font-bold gradient-text">AutoMark</span>
        </div>

        <nav className="flex-1 space-y-1">
          {sidebarLinks.map((link) => (
            <button
              key={link.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                link.active
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              {link.icon}
              {link.label}
            </button>
          ))}
        </nav>

        <div className="space-y-3 mt-4">
          <button
            onClick={handleSeedData}
            disabled={seeding}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors disabled:opacity-50"
          >
            <Database className="w-4 h-4" />
            {seeding ? "Seeding..." : "Load Demo Data"}
          </button>
          <button
            onClick={signOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 lg:hidden">
            <Zap className="w-5 h-5 text-primary" />
            <span className="font-heading font-bold gradient-text">AutoMark</span>
          </div>
          <h1 className="hidden lg:block font-heading text-xl font-semibold">Dashboard</h1>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-secondary/50 transition-colors text-muted-foreground hover:text-foreground relative">
              <Bell className="w-5 h-5" />
              {insights.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
              )}
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">
              {user?.email?.charAt(0).toUpperCase() || "U"}
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6 max-w-7xl">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {/* Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <MetricCard
                  title="Total Visitors"
                  value={formatNumber(metrics.totalVisitors || 84200)}
                  change={metrics.visitorChange || 12.5}
                  icon={<Globe className="w-4 h-4" />}
                />
                <MetricCard
                  title="Conversion Rate"
                  value={(metrics.conversionRate || 3.8).toFixed(1)}
                  suffix="%"
                  change={metrics.conversionChange || 0.4}
                  icon={<Zap className="w-4 h-4" />}
                />
                <MetricCard
                  title="Active Leads"
                  value={formatNumber(metrics.activeLeads || 1247)}
                  change={metrics.leadsChange || -2.1}
                  icon={<Users className="w-4 h-4" />}
                />
                <MetricCard
                  title="Revenue Impact"
                  value={`$${formatNumber(metrics.revenue || 42800)}`}
                  change={metrics.revenueChange || 18.3}
                  icon={<BarChart3 className="w-4 h-4" />}
                />
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <TrafficChart data={traffic} />
                </div>
                <ChannelBreakdown />
              </div>

              {/* Bottom Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <AIInsights data={insights} />
                <TopKeywords data={keywords} />
                <SocialEngagement data={social} />
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
