import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp, Phone, Clock, CheckCircle } from "lucide-react";

export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Analytics & Reporting</h1>
          <p className="text-muted-foreground">System-wide performance metrics and insights</p>
        </div>
        <Button className="gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 shadow-apple-md">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success font-medium">
              +23%
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Total Calls</p>
          <p className="text-3xl font-semibold">8,549</p>
          <p className="text-xs text-muted-foreground mt-2">This month</p>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success font-medium">
              +2.1%
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Success Rate</p>
          <p className="text-3xl font-semibold">96.4%</p>
          <p className="text-xs text-muted-foreground mt-2">All clients</p>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-warning" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground font-medium">
              -0.5%
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Avg Duration</p>
          <p className="text-3xl font-semibold">4:32</p>
          <p className="text-xs text-muted-foreground mt-2">Minutes per call</p>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success font-medium">
              +15%
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Appointments</p>
          <p className="text-3xl font-semibold">1,247</p>
          <p className="text-xs text-muted-foreground mt-2">Booked this month</p>
        </Card>
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 shadow-apple-md">
          <h2 className="text-xl font-semibold mb-4">Call Volume Trend</h2>
          <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
            <p className="text-muted-foreground">Chart visualization coming soon</p>
          </div>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <h2 className="text-xl font-semibold mb-4">Client Performance</h2>
          <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
            <p className="text-muted-foreground">Chart visualization coming soon</p>
          </div>
        </Card>
      </div>

      {/* Top Performers */}
      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-4">Top Performing Clients</h2>
        <div className="space-y-3">
          {[
            { name: "TechStart Inc", calls: 1247, rate: 98.2, trend: "up" },
            { name: "Acme Corporation", calls: 1089, rate: 97.5, trend: "up" },
            { name: "Global Solutions", calls: 945, rate: 96.8, trend: "up" },
          ].map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30 transition-smooth hover:bg-muted/50"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium">{client.name}</p>
                  <p className="text-sm text-muted-foreground">{client.calls} calls</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium">{client.rate}%</p>
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                </div>
                <TrendingUp className="w-5 h-5 text-success" />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
