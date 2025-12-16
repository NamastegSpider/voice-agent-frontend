import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Plus, CheckCircle2, Settings } from "lucide-react";

export default function Telephony() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Telephony Management</h1>
          <p className="text-muted-foreground">Configure telephony infrastructure and number assignments</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Number
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 shadow-apple-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Provider Status</p>
              <p className="text-lg font-semibold">Connected</p>
            </div>
          </div>
          <Button variant="outline" className="w-full gap-2">
            <Settings className="w-4 h-4" />
            Configure
          </Button>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">Available Numbers</p>
          <p className="text-3xl font-semibold mb-4">47</p>
          <Badge variant="secondary">Ready to assign</Badge>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">Assigned Numbers</p>
          <p className="text-3xl font-semibold mb-4">95</p>
          <Badge>In use</Badge>
        </Card>
      </div>

      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-4">Recent Number Assignments</h2>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">+1 (555) 123-456{i}</p>
                  <p className="text-sm text-muted-foreground">Client {i}</p>
                </div>
              </div>
              <Badge>Active</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
