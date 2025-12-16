import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  UserPlus,
  Search,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState("");

  const clients = [
    { id: 1, name: "Acme Corporation", email: "contact@acme.com", phone: "+1 (555) 123-4567", credits: 5000, status: "active", registered: "2024-01-15" },
    { id: 2, name: "TechStart Inc", email: "hello@techstart.com", phone: "+1 (555) 234-5678", credits: 12500, status: "active", registered: "2024-02-01" },
    { id: 3, name: "Global Solutions", email: "info@global.com", phone: "+1 (555) 345-6789", credits: 850, status: "active", registered: "2024-02-10" },
    { id: 4, name: "Innovation Labs", email: "contact@innovation.com", phone: "+1 (555) 456-7890", credits: 3200, status: "inactive", registered: "2024-01-28" },
    { id: 5, name: "Digital Dynamics", email: "team@digital.com", phone: "+1 (555) 567-8901", credits: 0, status: "suspended", registered: "2024-03-05" },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle2 className="w-4 h-4" />;
      case "inactive":
        return <Clock className="w-4 h-4" />;
      case "suspended":
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" => {
    switch (status) {
      case "active":
        return "default";
      case "inactive":
        return "secondary";
      case "suspended":
        return "destructive";
      default:
        return "default";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Clients & Prompts</h1>
          <p className="text-muted-foreground">Manage client accounts and AI prompts</p>
        </div>
        <Button className="gap-2">
          <UserPlus className="w-4 h-4" />
          Add New Client
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Total Clients</p>
          <p className="text-2xl font-semibold">142</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Active</p>
          <p className="text-2xl font-semibold text-success">128</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Inactive</p>
          <p className="text-2xl font-semibold text-warning">11</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Suspended</p>
          <p className="text-2xl font-semibold text-destructive">3</p>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="p-6 shadow-apple-md">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search clients by name, email, or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Filter</Button>
            <Button variant="outline">Export</Button>
          </div>
        </div>

        {/* Clients Table */}
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Client Name</TableHead>
                <TableHead className="font-semibold">Contact</TableHead>
                <TableHead className="font-semibold">Credits</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Registered</TableHead>
                <TableHead className="font-semibold text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id} className="transition-smooth hover:bg-muted/30">
                  <TableCell>
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <p className="text-sm text-muted-foreground">{client.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">{client.phone}</p>
                  </TableCell>
                  <TableCell>
                    <p className={`font-medium ${client.credits < 1000 ? "text-warning" : ""}`}>
                      {client.credits.toLocaleString()}
                    </p>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={getStatusVariant(client.status)}
                      className="gap-1 capitalize"
                    >
                      {getStatusIcon(client.status)}
                      {client.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm text-muted-foreground">{client.registered}</p>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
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
