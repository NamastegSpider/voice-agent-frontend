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
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Download,
  Play,
  Phone,
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  PhoneCall,
  Calendar,
} from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

export default function CallsHistory() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [dispositionOpen, setDispositionOpen] = useState(false);

  const calls = [
    {
      id: 1,
      lead: "John Smith",
      phone: "+1 (555) 123-4567",
      date: "2024-03-15 10:30 AM",
      duration: "3:45",
      disposition: "Interested",
      credits: 4,
    },
    {
      id: 2,
      lead: "Sarah Johnson",
      phone: "+1 (555) 234-5678",
      date: "2024-03-15 09:15 AM",
      duration: "2:30",
      disposition: "No Answer",
      credits: 3,
    },
    {
      id: 3,
      lead: "Mike Davis",
      phone: "+1 (555) 345-6789",
      date: "2024-03-14 4:20 PM",
      duration: "5:12",
      disposition: "Appointment Booked",
      credits: 5,
    },
  ];

  const getDispositionVariant = (disposition: string) => {
    if (disposition === "Interested" || disposition === "Appointment Booked") return "default";
    if (disposition === "No Answer") return "secondary";
    return "outline";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Calls & History</h1>
          <p className="text-muted-foreground">View call history and initiate calls</p>
        </div>
        <Button className="gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Total Calls</p>
          <p className="text-2xl font-semibold">247</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Completed</p>
          <p className="text-2xl font-semibold text-success">189</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">No Answer</p>
          <p className="text-2xl font-semibold text-warning">42</p>
        </Card>
        <Card className="p-4 shadow-apple-sm">
          <p className="text-sm text-muted-foreground mb-1">Avg Duration</p>
          <p className="text-2xl font-semibold">4:12</p>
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
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="no-answer">No Answer</SelectItem>
                <SelectItem value="interested">Interested</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button>Apply Filter</Button>

        {/* Call History Table */}
        <div className="rounded-lg border border-border overflow-hidden mt-6">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Date/Time</TableHead>
                <TableHead className="font-semibold">Lead Name</TableHead>
                <TableHead className="font-semibold">Phone</TableHead>
                <TableHead className="font-semibold">Duration</TableHead>
                <TableHead className="font-semibold">Disposition</TableHead>
                <TableHead className="font-semibold">Credits</TableHead>
                <TableHead className="font-semibold text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {calls.map((call) => (
                <TableRow key={call.id} className="transition-smooth hover:bg-muted/30">
                  <TableCell className="text-sm">{call.date}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium">{call.lead}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{call.phone}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      {call.duration}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getDispositionVariant(call.disposition)}>
                      {call.disposition}
                    </Badge>
                  </TableCell>
                  <TableCell>{call.credits}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Play className="w-4 h-4" />
                        Play
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setDetailsOpen(true)}>
                        <FileText className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <PhoneCall className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">Showing 1-20 of 247 calls</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </Card>

      {/* Call Details Modal */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Call Details</DialogTitle>
            <DialogDescription>Full information about this call</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground">Lead Name</Label>
                <p className="font-medium mt-1">John Smith</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Phone Number</Label>
                <p className="font-medium mt-1">+1 (555) 123-4567</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Date/Time</Label>
                <p className="font-medium mt-1">2024-03-15 10:30 AM</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Duration</Label>
                <p className="font-medium mt-1">3:45</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Credits Used</Label>
                <p className="font-medium mt-1">4 credits</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Disposition</Label>
                <Badge className="mt-1">Interested</Badge>
              </div>
            </div>
            <div>
              <Label className="text-muted-foreground mb-2 block">Recording</Label>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                <Play className="w-4 h-4" />
                <div className="flex-1 h-1 bg-muted rounded-full">
                  <div className="w-1/3 h-full bg-primary rounded-full"></div>
                </div>
                <span className="text-xs text-muted-foreground">1:15 / 3:45</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setDetailsOpen(false)}>
              Close
            </Button>
            <Button className="flex-1 gap-2">
              <PhoneCall className="w-4 h-4" />
              Call Again
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Post-Call Disposition Modal */}
      <Dialog open={dispositionOpen} onOpenChange={setDispositionOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Call Disposition</DialogTitle>
            <DialogDescription>Record the outcome of this call</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
              <div><span className="font-medium">Lead:</span> John Smith</div>
              <div><span className="font-medium">Duration:</span> 3:45</div>
              <div><span className="font-medium">Credits:</span> 4</div>
            </div>

            <div>
              <Label className="mb-3 block">Select Disposition *</Label>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="h-auto py-3 gap-2 justify-start">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span>Interested</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 gap-2 justify-start">
                  <XCircle className="w-5 h-5 text-destructive" />
                  <span>Not Interested</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 gap-2 justify-start">
                  <Phone className="w-5 h-5" />
                  <span>Callback Request</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 gap-2 justify-start">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Appointment</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 gap-2 justify-start">
                  <XCircle className="w-5 h-5 text-warning" />
                  <span>No Answer</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 gap-2 justify-start">
                  <XCircle className="w-5 h-5 text-muted-foreground" />
                  <span>Wrong Number</span>
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Call Notes</Label>
              <Textarea
                id="notes"
                placeholder="Add any additional notes about this call..."
                className="mt-2"
                rows={3}
              />
            </div>

            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <Label className="mb-2 block">Appointment Details</Label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="apptDate" className="text-sm">Date</Label>
                  <Input id="apptDate" type="date" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="apptTime" className="text-sm">Time</Label>
                  <Input id="apptTime" type="time" className="mt-1" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">Cancel</Button>
            <Button variant="outline" className="flex-1">Save & Call Next</Button>
            <Button className="flex-1">Save Disposition</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
