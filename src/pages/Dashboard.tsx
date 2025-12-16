import { MetricCard } from "@/components/MetricCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Phone,
  CreditCard,
  TrendingUp,
  PhoneCall,
  UserPlus,
  Settings,
  Activity,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function Dashboard() {
  const recentActivity = [
    { id: 1, type: "client", message: "New client registered: Acme Corp", time: "2 minutes ago" },
    { id: 2, type: "call", message: "High volume call completed: 45 minutes", time: "15 minutes ago" },
    { id: 3, type: "credit", message: "Credit recharge: TechStart Inc - 5000 credits", time: "1 hour ago" },
    { id: 4, type: "system", message: "System health check passed", time: "2 hours ago" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
          <Button className="gap-2">
            <UserPlus className="w-4 h-4" />
            Add Client
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Active Clients"
          value="142"
          change="+12% from last month"
          icon={Users}
          trend="up"
        />
        <MetricCard
          title="Total Calls"
          value="8,549"
          change="+23% from last month"
          icon={Phone}
          trend="up"
        />
        <MetricCard
          title="Credits Consumed"
          value="245.8K"
          change="84% of allocated"
          icon={CreditCard}
          trend="neutral"
        />
        <MetricCard
          title="Success Rate"
          value="96.4%"
          change="+2.1% improvement"
          icon={TrendingUp}
          trend="up"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 p-6 shadow-apple-md">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 transition-smooth hover:bg-muted"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {activity.type === "client" && <Users className="w-5 h-5 text-primary" />}
                  {activity.type === "call" && <PhoneCall className="w-5 h-5 text-primary" />}
                  {activity.type === "credit" && <CreditCard className="w-5 h-5 text-primary" />}
                  {activity.type === "system" && <Activity className="w-5 h-5 text-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{activity.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* System Health */}
        <Card className="p-6 shadow-apple-md">
          <h2 className="text-xl font-semibold mb-6">System Health</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-success/10">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <span className="text-sm font-medium">Telephony Service</span>
              </div>
              <span className="text-xs font-medium text-success">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-success/10">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <span className="text-sm font-medium">API Uptime</span>
              </div>
              <span className="text-xs font-medium text-success">99.9%</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-success/10">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <span className="text-sm font-medium">Database</span>
              </div>
              <span className="text-xs font-medium text-success">Healthy</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-warning/10">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-warning" />
                <span className="text-sm font-medium">Storage</span>
              </div>
              <span className="text-xs font-medium text-warning">78% Used</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Active Calls Section */}
      <Card className="p-6 shadow-apple-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Active Calls</h2>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm text-muted-foreground">12 calls in progress</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((call) => (
            <div
              key={call}
              className="p-4 rounded-lg border border-border bg-card transition-smooth hover:shadow-apple-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Client {call}</span>
                <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success font-medium">
                  Active
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Duration: 00:{23 + call}:45</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Phone className="w-3 h-3" />
                <span>+1 (555) 123-456{call}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
