import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Phone,
  BarChart3,
  Shield,
  CreditCard,
  HeadphonesIcon,
  Settings,
  FileText,
  Calendar,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const adminMenuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Clients", url: "/clients", icon: Users },
  { title: "Prompts", url: "/prompts", icon: FileText },
  { title: "Telephony", url: "/telephony", icon: Phone },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Compliance", url: "/compliance", icon: Shield },
  { title: "Billing", url: "/billing", icon: CreditCard },
  { title: "Support", url: "/support", icon: HeadphonesIcon },
  { title: "Settings", url: "/settings", icon: Settings },
];

const clientMenuItems = [
  { title: "Dashboard", url: "/client/dashboard", icon: LayoutDashboard },
  { title: "Leads", url: "/client/leads", icon: Users },
  { title: "Calls", url: "/client/calls", icon: Phone },
  { title: "Appointments", url: "/client/appointments", icon: Calendar },
  { title: "Support", url: "/client/support", icon: HeadphonesIcon },
];

export function AppSidebar() {
  const { open } = useSidebar();
  const location = useLocation();
  const isClientPortal = location.pathname.startsWith("/client");
  const menuItems = isClientPortal ? clientMenuItems : adminMenuItems;
  const portalTitle = isClientPortal ? "Client Portal" : "Admin Portal";

  return (
    <Sidebar className={open ? "w-64" : "w-16"} collapsible="icon">
      <SidebarContent className="pt-6">
        <div className={`px-4 mb-6 ${!open && "px-2"}`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-primary-foreground" />
            </div>
            {open && (
              <div>
                <h1 className="text-lg font-semibold">AI Telephony</h1>
                <p className="text-xs text-muted-foreground">{portalTitle}</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg transition-smooth hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      {open && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
