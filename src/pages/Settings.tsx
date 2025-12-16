import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings as SettingsIcon, Save } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Settings</h1>
        <p className="text-muted-foreground">Configure system settings and preferences</p>
      </div>

      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-6">Admin Profile</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" defaultValue="Admin User" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="admin@example.com" className="mt-2" />
          </div>
          <Button className="gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </div>
      </Card>

      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-6">System Configuration</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <Label htmlFor="retention">Data Retention Period (days)</Label>
            <Input id="retention" type="number" defaultValue="90" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="credit">Credit Per Minute</Label>
            <Input id="credit" type="number" defaultValue="1" className="mt-2" />
          </div>
          <Button className="gap-2">
            <Save className="w-4 h-4" />
            Update Configuration
          </Button>
        </div>
      </Card>
    </div>
  );
}
