import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Prompts from "./pages/Prompts";
import Analytics from "./pages/Analytics";
import Telephony from "./pages/Telephony";
import Compliance from "./pages/Compliance";
import Billing from "./pages/Billing";
import Support from "./pages/Support";
import Settings from "./pages/Settings";
import AdminLogin from "./pages/AdminLogin";
import ClientLogin from "./pages/ClientLogin";
import ClientDashboard from "./pages/ClientDashboard";
import Leads from "./pages/Leads";
import CallsHistory from "./pages/CallsHistory";
import Appointments from "./pages/Appointments";
import ClientSupport from "./pages/ClientSupport";
import ClientProfile from "./pages/ClientProfile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/client-login" element={<ClientLogin />} />
          <Route path="/" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
          <Route path="/clients" element={<DashboardLayout><Clients /></DashboardLayout>} />
          <Route path="/prompts" element={<DashboardLayout><Prompts /></DashboardLayout>} />
          <Route path="/analytics" element={<DashboardLayout><Analytics /></DashboardLayout>} />
          <Route path="/telephony" element={<DashboardLayout><Telephony /></DashboardLayout>} />
          <Route path="/compliance" element={<DashboardLayout><Compliance /></DashboardLayout>} />
          <Route path="/billing" element={<DashboardLayout><Billing /></DashboardLayout>} />
          <Route path="/support" element={<DashboardLayout><Support /></DashboardLayout>} />
          <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
          <Route path="/client/dashboard" element={<DashboardLayout><ClientDashboard /></DashboardLayout>} />
          <Route path="/client/leads" element={<DashboardLayout><Leads /></DashboardLayout>} />
          <Route path="/client/calls" element={<DashboardLayout><CallsHistory /></DashboardLayout>} />
          <Route path="/client/appointments" element={<DashboardLayout><Appointments /></DashboardLayout>} />
          <Route path="/client/support" element={<DashboardLayout><ClientSupport /></DashboardLayout>} />
          <Route path="/client/profile" element={<DashboardLayout><ClientProfile /></DashboardLayout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
