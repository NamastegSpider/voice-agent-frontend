import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, User } from "lucide-react";

export default function ClientProfile() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Profile & Settings</h1>
        <p className="text-muted-foreground">Update your profile information</p>
      </div>

      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-6">Profile Information</h2>
        <div className="space-y-4 max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input id="name" defaultValue="John Doe" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                defaultValue="john@example.com"
                disabled
                className="mt-2 bg-muted"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Contact admin to change email
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="company">Company Name</Label>
              <Input id="company" defaultValue="Acme Corporation" className="mt-2" />
            </div>
          </div>

          <Button className="gap-2">
            <Save className="w-4 h-4" />
            Update Profile
          </Button>
        </div>
      </Card>

      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-6">Change Password</h2>
        <div className="space-y-4 max-w-2xl">
          <div>
            <Label htmlFor="currentPassword">Current Password *</Label>
            <Input id="currentPassword" type="password" className="mt-2" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="newPassword">New Password *</Label>
              <Input id="newPassword" type="password" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="confirmPassword">Confirm New Password *</Label>
              <Input id="confirmPassword" type="password" className="mt-2" />
            </div>
          </div>
          <Button>Update Password</Button>
        </div>
      </Card>

      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-6">Escalation Settings</h2>
        <div className="space-y-4 max-w-2xl">
          <div>
            <Label htmlFor="escalationPhone">Escalation Phone Number</Label>
            <Input
              id="escalationPhone"
              type="tel"
              placeholder="+1 (555) 987-6543"
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Calls will be forwarded to this number if customer requests a human agent
            </p>
          </div>
          <Button className="gap-2">
            <Save className="w-4 h-4" />
            Save Settings
          </Button>
        </div>
      </Card>
    </div>
  );
}
