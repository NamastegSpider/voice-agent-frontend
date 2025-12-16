import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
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
import { Save, TestTube, Trash2, FileText, Edit } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Prompts() {
  const [selectedClient, setSelectedClient] = useState("");
  const [promptName, setPromptName] = useState("");
  const [promptContent, setPromptContent] = useState("");
  const maxChars = 10000;

  const placeholderText = `You are a sales agent for [Company Name].

Company Information:
- Address: 
- Phone: 
- Hours: 

Products/Services:
- Product 1: Description, Price
- Product 2: Description, Price

FAQs:
Q: Common question?
A: Answer

Instructions:
- Be friendly and professional
- Ask for appointment if customer is interested
- Use variables: {customer_name}, {phone_number}`;

  const savedPrompts = [
    { id: 1, client: "Acme Corp", name: "Sales Prompt - Tech Products", lastUpdated: "2024-03-15" },
    { id: 2, client: "TechStart Inc", name: "Support Agent Prompt", lastUpdated: "2024-03-14" },
    { id: 3, client: "Global Solutions", name: "Appointment Booking Prompt", lastUpdated: "2024-03-12" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Prompt Management</h1>
          <p className="text-muted-foreground">Create and manage AI prompts for each client</p>
        </div>
      </div>

      {/* Prompt Editor */}
      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-6">Create/Edit Prompt</h2>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="client">Select Client *</Label>
              <Select value={selectedClient} onValueChange={setSelectedClient}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Choose a client" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="acme">Acme Corporation</SelectItem>
                  <SelectItem value="techstart">TechStart Inc</SelectItem>
                  <SelectItem value="global">Global Solutions</SelectItem>
                  <SelectItem value="innovation">Innovation Labs</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="promptName">Prompt Name *</Label>
              <Input
                id="promptName"
                placeholder="e.g., Sales Prompt for ABC Corp"
                value={promptName}
                onChange={(e) => setPromptName(e.target.value)}
                className="mt-2"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label htmlFor="promptContent">Prompt Content *</Label>
              <span className="text-xs text-muted-foreground">
                {promptContent.length} / {maxChars} characters
              </span>
            </div>
            <Textarea
              id="promptContent"
              placeholder={placeholderText}
              value={promptContent}
              onChange={(e) => setPromptContent(e.target.value.slice(0, maxChars))}
              className="min-h-[400px] font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Use variables: {"{customer_name}"}, {"{phone_number}"}, {"{company_name}"}
            </p>
          </div>

          <div className="flex gap-3">
            <Button className="gap-2">
              <Save className="w-4 h-4" />
              Save Prompt
            </Button>
            <Button variant="outline" className="gap-2">
              <TestTube className="w-4 h-4" />
              Test Prompt
            </Button>
            <Button variant="outline" className="gap-2">
              <Trash2 className="w-4 h-4" />
              Clear
            </Button>
          </div>
        </div>
      </Card>

      {/* Previously Saved Prompts */}
      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-6">Previously Saved Prompts</h2>
        
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Client Name</TableHead>
                <TableHead className="font-semibold">Prompt Name</TableHead>
                <TableHead className="font-semibold">Last Updated</TableHead>
                <TableHead className="font-semibold text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {savedPrompts.map((prompt) => (
                <TableRow key={prompt.id} className="transition-smooth hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium">{prompt.client}</span>
                    </div>
                  </TableCell>
                  <TableCell>{prompt.name}</TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">{prompt.lastUpdated}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Edit className="w-4 h-4" />
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2">
                        <FileText className="w-4 h-4" />
                        View
                      </Button>
                    </div>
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
