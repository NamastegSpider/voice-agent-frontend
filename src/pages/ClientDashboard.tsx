import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Phone,
  TrendingUp,
  Calendar,
  Upload,
  FileText,
  CalendarDays,
  PhoneCall,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function ClientDashboard() {
  const credits = 850;
  const lowBalanceThreshold = 1000;

  const recentCalls = [
    { id: 1, lead: "John Smith", duration: "3:45", status: "Success", time: "10 mins ago" },
    { id: 2, lead: "Sarah Johnson", duration: "2:30", status: "No Answer", time: "25 mins ago" },
    { id: 3, lead: "Mike Davis", duration: "5:12", status: "Interested", time: "1 hour ago" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your calling overview.</p>
      </div>

      {/* Low Balance Alert */}
      {credits < lowBalanceThreshold && (
        <Alert className="border-warning bg-warning/10 animate-fade-in">
          <AlertDescription className="text-warning">
            ⚠️ Low balance! You have {credits} credits remaining. Consider recharging soon.
          </AlertDescription>
        </Alert>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 shadow-apple-md">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-primary" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Credits Remaining</p>
          <p className="text-3xl font-semibold mb-2">{credits.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Available for use</p>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <Phone className="w-6 h-6 text-success" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success font-medium">
              +15%
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Total Calls</p>
          <p className="text-3xl font-semibold mb-2">247</p>
          <p className="text-xs text-muted-foreground">This month</p>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Success Rate</p>
          <p className="text-3xl font-semibold mb-2">94.2%</p>
          <p className="text-xs text-muted-foreground">Overall performance</p>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-success" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success font-medium">
              +8
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Appointments</p>
          <p className="text-3xl font-semibold mb-2">42</p>
          <p className="text-xs text-muted-foreground">Booked this month</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Button className="gap-2 h-auto py-4" size="lg">
            <PhoneCall className="w-5 h-5" />
            <span>Start New Call</span>
          </Button>
          <Button variant="outline" className="gap-2 h-auto py-4" size="lg">
            <Upload className="w-5 h-5" />
            <span>Upload Leads</span>
          </Button>
          <Button variant="outline" className="gap-2 h-auto py-4" size="lg">
            <FileText className="w-5 h-5" />
            <span>View All Calls</span>
          </Button>
          <Button variant="outline" className="gap-2 h-auto py-4" size="lg">
            <CalendarDays className="w-5 h-5" />
            <span>View Appointments</span>
          </Button>
        </div>
      </Card>

      {/* Recent Calls */}
      <Card className="p-6 shadow-apple-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Recent Calls</h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>

        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Lead Name</TableHead>
                <TableHead className="font-semibold">Duration</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Time</TableHead>
                <TableHead className="font-semibold">Recording</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentCalls.map((call) => (
                <TableRow key={call.id} className="transition-smooth hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium">{call.lead}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{call.duration}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        call.status === "Success" || call.status === "Interested"
                          ? "default"
                          : "secondary"
                      }
                      className="gap-1"
                    >
                      {call.status === "Success" && <CheckCircle2 className="w-3 h-3" />}
                      {call.status === "No Answer" && <XCircle className="w-3 h-3" />}
                      {call.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{call.time}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      Play
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
