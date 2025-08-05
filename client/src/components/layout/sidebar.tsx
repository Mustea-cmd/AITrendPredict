import { BarChart3, Upload, Brain, FileText, Settings, User, Sparkles } from "lucide-react";
import { useLocation } from "wouter";

const navigationItems = [
  { icon: BarChart3, label: "Dashboard", href: "/", active: false },
  { icon: Sparkles, label: "Advanced Features", href: "/advanced", active: false },
  { icon: Upload, label: "Data Upload", href: "/upload", active: false },
  { icon: Brain, label: "ML Models", href: "/models", active: false },
  { icon: FileText, label: "Reports", href: "/reports", active: false },
  { icon: Settings, label: "Settings", href: "/settings", active: false },
];

export default function Sidebar() {
  const [location] = useLocation();
  
  return (
    <aside className="w-64 bg-surface shadow-lg border-r border-gray-200 flex flex-col" data-testid="sidebar">
      {/* Logo and Brand */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="text-white w-4 h-4" />
          </div>
          <h1 className="text-xl font-bold text-gray-900" data-testid="app-title">Augie Analytics</h1>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2" data-testid="navigation-menu">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;
          return (
            <a
              key={item.label}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200" data-testid="user-profile">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User className="text-gray-600 w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate" data-testid="user-name">
              Mustapha Lawal
            </p>
            <p className="text-xs text-gray-500 truncate">Data Analyst</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
