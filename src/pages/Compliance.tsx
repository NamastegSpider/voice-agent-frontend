import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Download, FileText } from "lucide-react";

export default function Compliance() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Compliance & Privacy</h1>
          <p className="text-muted-foreground">Maintain regulatory compliance and audit trails</p>
        </div>
        <Button className="gap-2">
          <Download className="w-4 h-4" />
          Export Audit Log
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 shadow-apple-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Compliance Status</p>
              <p className="text-lg font-semibold text-success">Compliant</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">Audit Records</p>
          <p className="text-3xl font-semibold mb-2">12,547</p>
          <p className="text-xs text-muted-foreground">Last 30 days</p>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">Data Retention</p>
          <p className="text-3xl font-semibold mb-2">90 days</p>
          <p className="text-xs text-muted-foreground">Current policy</p>
        </Card>
      </div>

      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-4">Recent Audit Logs</h2>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Admin action logged</p>
                  <p className="text-sm text-muted-foreground">{i} hour{i > 1 ? 's' : ''} ago</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
