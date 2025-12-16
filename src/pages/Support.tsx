import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export default function Support() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Support & Quality</h1>
          <p className="text-muted-foreground">Manage client support requests and quality standards</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">Open Tickets</p>
          <p className="text-3xl font-semibold mb-2">12</p>
          <Badge variant="secondary">Pending</Badge>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">In Progress</p>
          <p className="text-3xl font-semibold mb-2">8</p>
          <Badge>Active</Badge>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">Resolved</p>
          <p className="text-3xl font-semibold mb-2">145</p>
          <Badge variant="secondary">This month</Badge>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">Avg Response Time</p>
          <p className="text-3xl font-semibold mb-2">2.4h</p>
          <p className="text-xs text-success">-15% improvement</p>
        </Card>
      </div>

      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-4">Recent Support Tickets</h2>
        <div className="space-y-3">
          {[
            { id: "TK-1234", client: "Acme Corp", subject: "API Integration Issue", priority: "high", status: "open" },
            { id: "TK-1235", client: "TechStart Inc", subject: "Credit Balance Query", priority: "medium", status: "in-progress" },
            { id: "TK-1236", client: "Global Solutions", subject: "Call Quality Feedback", priority: "low", status: "resolved" },
          ].map((ticket) => (
            <div
              key={ticket.id}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  {ticket.status === "open" && <AlertCircle className="w-5 h-5 text-warning" />}
                  {ticket.status === "in-progress" && <Clock className="w-5 h-5 text-primary" />}
                  {ticket.status === "resolved" && <CheckCircle2 className="w-5 h-5 text-success" />}
                </div>
                <div>
                  <p className="font-medium">{ticket.subject}</p>
                  <p className="text-sm text-muted-foreground">{ticket.client} • {ticket.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={ticket.priority === "high" ? "destructive" : "secondary"}>
                  {ticket.priority}
                </Badge>
                <Badge variant={ticket.status === "resolved" ? "default" : "secondary"}>
                  {ticket.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
