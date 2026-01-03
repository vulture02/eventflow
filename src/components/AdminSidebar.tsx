import { Link, useLocation } from "react-router-dom";
import { Calendar, LayoutDashboard, PlusCircle, Settings, TicketCheck, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { path: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/admin/create-event", label: "Create Event", icon: PlusCircle },
  { path: "/admin/events", label: "My Events", icon: Calendar },
  { path: "/admin/registrations", label: "Registrations", icon: TicketCheck },
];

const AdminSidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-foreground text-primary-foreground flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-primary-foreground/10">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 gradient-bg-accent rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-accent-foreground" />
          </div>
          <div>
            <span className="font-display text-lg font-bold">Eventory</span>
            <p className="text-xs text-primary-foreground/50">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {sidebarLinks.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;

          return (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-foreground/10 text-primary-foreground"
                  : "text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/5"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-primary-foreground/10">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Admin User</p>
            <p className="text-xs text-primary-foreground/50 truncate">admin@eventory.com</p>
          </div>
          <button className="p-2 hover:bg-primary-foreground/10 rounded-lg">
            <Settings className="w-4 h-4 text-primary-foreground/60" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
