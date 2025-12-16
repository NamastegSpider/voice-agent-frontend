import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Send, MessageSquare, HelpCircle, Upload } from "lucide-react";

export default function ClientSupport() {
  const [searchQuery, setSearchQuery] = useState("");

  const faqs = [
    {
      question: "How do I add credits to my account?",
      answer: "You can add credits by contacting your account administrator. Credits will be added to your account balance and will be available immediately for use.",
      category: "billing",
    },
    {
      question: "What happens if I run out of credits?",
      answer: "When your credits reach zero, you won't be able to make new calls. You'll receive a low balance warning when you have less than 100 credits remaining.",
      category: "billing",
    },
    {
      question: "How long are call recordings stored?",
      answer: "Call recordings are stored for 90 days by default. You can download recordings for your records before they are automatically deleted.",
      category: "calls",
    },
  ];

  const tickets = [
    { id: "TK-1001", subject: "Cannot upload CSV file", status: "open", created: "2024-03-15" },
    { id: "TK-1002", subject: "Call quality issue", status: "in-progress", created: "2024-03-14" },
    { id: "TK-1003", subject: "Credit balance question", status: "resolved", created: "2024-03-10" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Support</h1>
        <p className="text-muted-foreground">Access help and submit support requests</p>
      </div>

      <Tabs defaultValue="faq" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="faq">FAQs</TabsTrigger>
          <TabsTrigger value="submit">Submit Ticket</TabsTrigger>
          <TabsTrigger value="tickets">My Tickets</TabsTrigger>
        </TabsList>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-6">
          <Card className="p-6 shadow-apple-md">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
                <TabsTrigger value="technical">Technical</TabsTrigger>
                <TabsTrigger value="calls">Calls</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        <div className="flex items-start gap-3">
                          <HelpCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span>{faq.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pl-8 text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
            </Tabs>
          </Card>
        </TabsContent>

        {/* Submit Ticket Tab */}
        <TabsContent value="submit">
          <Card className="p-6 shadow-apple-md">
            <h2 className="text-xl font-semibold mb-6">Submit Support Ticket</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="subject">Subject *</Label>
                <Input
                  id="subject"
                  placeholder="Brief description of your issue"
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select defaultValue="medium">
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  placeholder="Please describe your issue in detail..."
                  className="mt-2"
                  rows={6}
                />
              </div>
              <div>
                <Label htmlFor="attachment">Attach File (Optional)</Label>
                <div className="mt-2 border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-muted/50 transition-smooth cursor-pointer">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PNG, JPG, PDF up to 10MB
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button className="gap-2">
                  <Send className="w-4 h-4" />
                  Submit Ticket
                </Button>
                <Button variant="outline">Clear</Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* My Tickets Tab */}
        <TabsContent value="tickets">
          <Card className="p-6 shadow-apple-md">
            <h2 className="text-xl font-semibold mb-6">My Support Tickets</h2>
            <div className="rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Ticket ID</TableHead>
                    <TableHead className="font-semibold">Subject</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="font-semibold">Created</TableHead>
                    <TableHead className="font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tickets.map((ticket) => (
                    <TableRow key={ticket.id} className="transition-smooth hover:bg-muted/30">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-primary" />
                          <span className="font-medium">{ticket.id}</span>
                        </div>
                      </TableCell>
                      <TableCell>{ticket.subject}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            ticket.status === "resolved"
                              ? "secondary"
                              : ticket.status === "in-progress"
                              ? "default"
                              : "outline"
                          }
                          className="capitalize"
                        >
                          {ticket.status.replace("-", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{ticket.created}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
