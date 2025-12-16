import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  UserPlus,
  Search,
  Upload,
  Phone,
  Edit,
  Trash2,
  Download,
  FileUp,
} from "lucide-react";

export default function Leads() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addLeadOpen, setAddLeadOpen] = useState(false);
  const [csvUploadOpen, setCsvUploadOpen] = useState(false);

  const leads = [
    { id: 1, name: "John Smith", phone: "+1 (555) 123-4567", email: "john@example.com", status: "new", lastCalled: "Never" },
    { id: 2, name: "Sarah Johnson", phone: "+1 (555) 234-5678", email: "sarah@example.com", status: "called", lastCalled: "2 hours ago" },
    { id: 3, name: "Mike Davis", phone: "+1 (555) 345-6789", email: "mike@example.com", status: "interested", lastCalled: "1 day ago" },
    { id: 4, name: "Emily Wilson", phone: "+1 (555) 456-7890", email: "emily@example.com", status: "not-interested", lastCalled: "3 days ago" },
  ];

  const getStatusVariant = (status: string): "default" | "secondary" | "outline" => {
    switch (status) {
      case "interested":
        return "default";
      case "called":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Leads Management</h1>
          <p className="text-muted-foreground">Add and manage leads for calling</p>
        </div>
        <div className="flex gap-3">
          <Dialog open={csvUploadOpen} onOpenChange={setCsvUploadOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Upload className="w-4 h-4" />
                Upload CSV
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Upload Leads CSV</DialogTitle>
                <DialogDescription>
                  Upload a CSV file with your leads. Format: Name, Phone, Email
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-muted/50 transition-smooth cursor-pointer">
                  <FileUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Drag and drop your CSV file here, or click to browse
                  </p>
                  <Button variant="outline" size="sm">
                    Browse Files
                  </Button>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Download className="w-4 h-4" />
                  <span className="underline cursor-pointer">Download sample CSV template</span>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCsvUploadOpen(false)}>
                  Cancel
                </Button>
                <Button>Upload Leads</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={addLeadOpen} onOpenChange={setAddLeadOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <UserPlus className="w-4 h-4" />
                Add Lead
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Lead</DialogTitle>
                <DialogDescription>
                  Enter the lead details below
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="leadName">Lead Name *</Label>
                  <Input id="leadName" placeholder="John Doe" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Acme Corp" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea id="notes" placeholder="Additional information..." className="mt-2" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddLeadOpen(false)}>
                  Cancel
                </Button>
                <Button variant="outline">Save & Call Now</Button>
                <Button>Save Lead</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Total Leads</p>
          <p className="text-2xl font-semibold">847</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">New</p>
          <p className="text-2xl font-semibold text-primary">234</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Interested</p>
          <p className="text-2xl font-semibold text-success">156</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Called</p>
          <p className="text-2xl font-semibold">457</p>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="p-6 shadow-apple-md">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="called">Called</SelectItem>
              <SelectItem value="interested">Interested</SelectItem>
              <SelectItem value="not-interested">Not Interested</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Leads Table */}
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Lead Name</TableHead>
                <TableHead className="font-semibold">Phone Number</TableHead>
                <TableHead className="font-semibold">Email</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Last Called</TableHead>
                <TableHead className="font-semibold text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.id} className="transition-smooth hover:bg-muted/30">
                  <TableCell>
                    <span className="font-medium">{lead.name}</span>
                  </TableCell>
                  <TableCell>{lead.phone}</TableCell>
                  <TableCell className="text-muted-foreground">{lead.email}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(lead.status)} className="capitalize">
                      {lead.status.replace("-", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{lead.lastCalled}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" className="gap-2">
                        <Phone className="w-4 h-4" />
                        Call
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">Showing 1-20 of 847 leads</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
