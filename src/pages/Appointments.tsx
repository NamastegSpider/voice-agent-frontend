import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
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
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  Download,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Edit,
  Phone,
} from "lucide-react";

export default function Appointments() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [editOpen, setEditOpen] = useState(false);

  const appointments = [
    {
      id: 1,
      date: "2024-03-20",
      time: "10:00 AM",
      lead: "John Smith",
      phone: "+1 (555) 123-4567",
      status: "upcoming",
      notes: "Interested in premium package",
    },
    {
      id: 2,
      date: "2024-03-22",
      time: "2:30 PM",
      lead: "Sarah Johnson",
      phone: "+1 (555) 234-5678",
      status: "upcoming",
      notes: "Follow up on pricing",
    },
    {
      id: 3,
      date: "2024-03-18",
      time: "11:00 AM",
      lead: "Mike Davis",
      phone: "+1 (555) 345-6789",
      status: "completed",
      notes: "Successfully closed deal",
    },
  ];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "upcoming":
        return "default";
      case "completed":
        return "secondary";
      case "cancelled":
        return "outline";
      default:
        return "outline";
    }
  };

  const getStatusIcon = (status: string) => {
    if (status === "completed") return <CheckCircle2 className="w-3 h-3" />;
    if (status === "cancelled") return <XCircle className="w-3 h-3" />;
    return <Clock className="w-3 h-3" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Appointments</h1>
          <p className="text-muted-foreground">View and manage booked appointments</p>
        </div>
        <Button className="gap-2">
          <Download className="w-4 h-4" />
          Export Appointments
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Total This Month</p>
          <p className="text-2xl font-semibold">42</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Upcoming</p>
          <p className="text-2xl font-semibold text-primary">18</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Completed</p>
          <p className="text-2xl font-semibold text-success">20</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">No-Show</p>
          <p className="text-2xl font-semibold text-warning">4</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6 shadow-apple-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <Label>From Date</Label>
            <Input type="date" className="mt-2" />
          </div>
          <div>
            <Label>To Date</Label>
            <Input type="date" className="mt-2" />
          </div>
          <div>
            <Label>Status</Label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="no-show">No-Show</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button>Apply Filter</Button>

        {/* Appointments Table */}
        <div className="rounded-lg border border-border overflow-hidden mt-6">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold">Time</TableHead>
                <TableHead className="font-semibold">Lead Name</TableHead>
                <TableHead className="font-semibold">Phone</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Notes</TableHead>
                <TableHead className="font-semibold text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.map((appt) => (
                <TableRow key={appt.id} className="transition-smooth hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{appt.date}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{appt.time}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">{appt.lead}</span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{appt.phone}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(appt.status)} className="gap-1 capitalize">
                      {getStatusIcon(appt.status)}
                      {appt.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                    {appt.notes}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => setEditOpen(true)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      {appt.status === "upcoming" && (
                        <>
                          <Button variant="ghost" size="sm">
                            <CheckCircle2 className="w-4 h-4 text-success" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <XCircle className="w-4 h-4 text-destructive" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">Showing 1-10 of 42 appointments</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </Card>

      {/* Edit Appointment Modal */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Appointment</DialogTitle>
            <DialogDescription>Update appointment details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Lead Name</Label>
              <Input value="John Smith" disabled className="mt-2" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="editDate">Appointment Date *</Label>
                <Input id="editDate" type="date" defaultValue="2024-03-20" className="mt-2" />
              </div>
              <div>
                <Label htmlFor="editTime">Appointment Time *</Label>
                <Input id="editTime" type="time" defaultValue="10:00" className="mt-2" />
              </div>
            </div>
            <div>
              <Label htmlFor="editStatus">Status</Label>
              <Select defaultValue="upcoming">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="no-show">No-Show</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="editNotes">Notes</Label>
              <Textarea
                id="editNotes"
                defaultValue="Interested in premium package"
                className="mt-2"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button>Update Appointment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
