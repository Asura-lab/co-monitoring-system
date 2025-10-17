import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Home,
  BarChart2,
  AlertTriangle,
  Settings,
  User,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Analytics", href: "/analytics", icon: BarChart2 },
    { name: "Alerts", href: "/alerts", icon: AlertTriangle },
    { name: "Settings", href: "/settings", icon: Settings },
    { name: "Profile", href: "/profile", icon: User },
  ];

  return (
    <div className="w-64 bg-card text-card-foreground h-full border-r shadow-sm">
      <div className="p-4 border-b">
        <h1 className="text-xl font-bold">CO Monitor</h1>
      </div>

      <nav className="mt-6 px-2">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center px-4 py-3 rounded-md transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="absolute bottom-0 w-64 p-4 border-t">
        <button className="flex items-center text-muted-foreground hover:text-foreground transition-colors w-full">
          <LogOut className="h-5 w-5 mr-3" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
}
