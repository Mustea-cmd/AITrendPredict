import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Smartphone,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  AlertTriangle,
  Bell,
  Download,
  Share2,
  Eye
} from "lucide-react";

const executiveMetrics = [
  {
    title: "Monthly Revenue",
    value: "$847K", 
    change: "+18.2%",
    trend: "up",
    status: "excellent"
  },
  {
    title: "Active Customers",
    value: "2,847",
    change: "+12.1%", 
    trend: "up",
    status: "good"
  },
  {
    title: "Churn Rate", 
    value: "2.4%",
    change: "-0.8%",
    trend: "down",
    status: "good"
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "-2.3%",
    trend: "down", 
    status: "attention"
  }
];

const alerts = [
  {
    id: "1",
    title: "Revenue Target Exceeded",
    description: "Q4 revenue forecast 18% above target",
    severity: "success",
    time: "2h ago"
  },
  {
    id: "2",
    title: "Churn Alert",
    description: "23 enterprise customers at risk",
    severity: "warning", 
    time: "4h ago"
  },
  {
    id: "3",
    title: "Integration Complete",
    description: "Stripe data sync successfully completed",
    severity: "info",
    time: "6h ago"
  }
];

export default function MobileDashboard() {
  const getTrendIcon = (trend: string) => {
    return trend === "up" ? 
      <TrendingUp className="w-4 h-4 text-green-600" /> : 
      <TrendingDown className="w-4 h-4 text-red-600" />;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "bg-green-100 text-green-700";
      case "good": 
        return "bg-blue-100 text-blue-700";
      case "attention":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "success":
        return "bg-green-100 text-green-700 border-green-200";
      case "warning":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "info":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "error":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="space-y-6" data-testid="mobile-dashboard">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Executive Mobile View</h3>
          <p className="text-sm text-gray-500">Optimized for mobile consumption</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="bg-purple-100 text-purple-600">
            <Smartphone className="w-3 h-3 mr-1" />
            Mobile-First
          </Badge>
          <Button variant="outline" size="sm" data-testid="button-mobile-app">
            <Download className="w-4 h-4 mr-2" />
            Get App
          </Button>
        </div>
      </div>

      {/* Mobile Optimized Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {executiveMetrics.map((metric, index) => (
          <Card 
            key={index}
            className="bg-surface shadow-sm border border-gray-200"
            data-testid={`mobile-metric-${index}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">
                  {metric.title}
                </span>
                {getTrendIcon(metric.trend)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-900">
                  {metric.value}
                </span>
                <Badge className={getStatusColor(metric.status)}>
                  {metric.change}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Mobile Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mobile Interface Preview */}
        <Card className="bg-surface shadow-sm border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Mobile App Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-900 rounded-[20px] p-3 max-w-[280px] mx-auto">
              <div className="bg-white rounded-[16px] overflow-hidden">
                {/* Phone Status Bar */}
                <div className="bg-black h-6 flex items-center justify-center">
                  <div className="w-20 h-1 bg-white rounded-full"></div>
                </div>
                
                {/* App Content */}
                <div className="p-4 space-y-3">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold">Augie Analytics</h4>
                    <div className="flex space-x-1">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        <Bell className="w-3 h-3 text-blue-600" />
                      </div>
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                        <Share2 className="w-3 h-3 text-gray-600" />
                      </div>
                    </div>
                  </div>

                  {/* Mini Metrics */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-green-50 p-2 rounded text-center">
                      <p className="text-xs text-green-600 font-medium">Revenue</p>
                      <p className="text-sm font-bold text-green-900">$847K</p>
                    </div>
                    <div className="bg-blue-50 p-2 rounded text-center">
                      <p className="text-xs text-blue-600 font-medium">Users</p>
                      <p className="text-sm font-bold text-blue-900">2,847</p>
                    </div>
                  </div>

                  {/* Mini Chart */}
                  <div className="bg-gray-50 p-3 rounded">
                    <p className="text-xs text-gray-600 mb-2">Revenue Trend</p>
                    <div className="flex items-end space-x-1 h-8">
                      {[20, 35, 45, 30, 55, 70, 85].map((height, i) => (
                        <div 
                          key={i}
                          className="bg-blue-500 rounded-sm flex-1"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-blue-600 text-white text-xs py-2 rounded font-medium">
                      View Reports
                    </button>
                    <button className="flex-1 border border-gray-300 text-gray-700 text-xs py-2 rounded font-medium">
                      Ask AI
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Smart Alerts */}
        <Card className="bg-surface shadow-sm border border-gray-200">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900">
                Smart Alerts
              </CardTitle>
              <Badge variant="secondary" className="bg-orange-100 text-orange-600">
                {alerts.length} active
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)}`}
                data-testid={`alert-${alert.id}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {alert.title}
                    </p>
                    <p className="text-xs mt-1">
                      {alert.description}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {alert.time}
                  </span>
                </div>
                <div className="flex space-x-2 mt-2">
                  <Button variant="ghost" size="sm" className="text-xs h-6 px-2">
                    View
                  </Button>
                  <Button variant="ghost" size="sm" className="text-xs h-6 px-2">
                    Dismiss
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Mobile Features Overview */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <Smartphone className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Mobile App Features
                </p>
                <p className="text-xs text-gray-600">
                  Push notifications • Offline access • Touch-optimized charts • Executive summaries
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <p className="text-lg font-bold text-purple-600">4.8</p>
                <p className="text-xs text-gray-500">App Rating</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-blue-600">25K+</p>
                <p className="text-xs text-gray-500">Downloads</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}