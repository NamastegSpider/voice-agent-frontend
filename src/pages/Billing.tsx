import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, DollarSign, TrendingUp, Plus } from "lucide-react";

export default function Billing() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Billing & Plans</h1>
          <p className="text-muted-foreground">Manage credit-based billing and monitor usage</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Credits
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 shadow-apple-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-semibold">$45,890</p>
            </div>
          </div>
          <p className="text-xs text-success">+12% from last month</p>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">Outstanding Credits</p>
          <p className="text-3xl font-semibold mb-2">245.8K</p>
          <p className="text-xs text-muted-foreground">Across all clients</p>
        </Card>

        <Card className="p-6 shadow-apple-md">
          <p className="text-sm text-muted-foreground mb-1">Avg Consumption</p>
          <p className="text-3xl font-semibold mb-2">1,730</p>
          <p className="text-xs text-muted-foreground">Credits per client/month</p>
        </Card>
      </div>

      <Card className="p-6 shadow-apple-md">
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
        <div className="space-y-3">
          {[
            { client: "TechStart Inc", amount: "$500", credits: "5,000", time: "2 hours ago" },
            { client: "Acme Corp", amount: "$1,000", credits: "10,000", time: "5 hours ago" },
            { client: "Global Solutions", amount: "$250", credits: "2,500", time: "1 day ago" },
          ].map((transaction, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="font-medium">{transaction.client}</p>
                  <p className="text-sm text-muted-foreground">{transaction.time}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">{transaction.amount}</p>
                <p className="text-sm text-muted-foreground">{transaction.credits} credits</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
