import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Database, 
  CreditCard, 
  Mail, 
  BarChart3, 
  Users, 
  ShoppingCart,
  Cloud,
  Zap,
  Plus,
  CheckCircle,
  Clock,
  AlertCircle
} from "lucide-react";

const integrations = [
  {
    name: "Stripe",
    description: "Payment processing and subscription billing",
    icon: CreditCard,
    status: "connected",
    category: "payments",
    metrics: "Revenue, subscriptions, charges",
    color: "bg-purple-100 text-purple-600",
    lastSync: "2 minutes ago"
  },
  {
    name: "Salesforce",
    description: "CRM and sales pipeline management", 
    icon: Users,
    status: "connected",
    category: "crm",
    metrics: "Leads, deals, customer data",
    color: "bg-blue-100 text-blue-600",
    lastSync: "5 minutes ago"
  },
  {
    name: "Google Analytics",
    description: "Website traffic and user behavior",
    icon: BarChart3,
    status: "connected", 
    category: "analytics",
    metrics: "Traffic, conversions, user sessions",
    color: "bg-orange-100 text-orange-600",
    lastSync: "1 minute ago"
  },
  {
    name: "Shopify",
    description: "E-commerce platform and store data",
    icon: ShoppingCart,
    status: "pending",
    category: "ecommerce",
    metrics: "Orders, products, inventory",
    color: "bg-green-100 text-green-600",
    lastSync: "Pending setup"
  },
  {
    name: "HubSpot",
    description: "Marketing automation and lead tracking",
    icon: Mail,
    status: "available",
    category: "marketing",
    metrics: "Campaigns, leads, email performance",
    color: "bg-red-100 text-red-600",
    lastSync: "Not connected"
  },
  {
    name: "AWS CloudWatch",
    description: "Infrastructure monitoring and logs",
    icon: Cloud,
    status: "available", 
    category: "infrastructure",
    metrics: "Server metrics, uptime, performance",
    color: "bg-gray-100 text-gray-600",
    lastSync: "Not connected"
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "connected":
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case "pending":
      return <Clock className="w-4 h-4 text-yellow-600" />;
    case "available":
      return <Plus className="w-4 h-4 text-gray-400" />;
    default:
      return <AlertCircle className="w-4 h-4 text-red-600" />;
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "connected":
      return "Connected";
    case "pending":
      return "Pending";
    case "available":
      return "Available";
    default:
      return "Error";
  }
};

export default function IntegrationHub() {
  const connectedCount = integrations.filter(i => i.status === "connected").length;
  const totalCount = integrations.length;
  const connectionRate = (connectedCount / totalCount) * 100;

  return (
    <div className="space-y-6" data-testid="integration-hub">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Data Integrations</h3>
          <p className="text-sm text-gray-500">Connect your business tools for unified analytics</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">{connectedCount}/{totalCount} Connected</p>
            <Progress value={connectionRate} className="w-24 h-2" />
          </div>
          <Button className="bg-primary hover:bg-blue-700" data-testid="button-add-integration">
            <Plus className="w-4 h-4 mr-2" />
            Add Integration
          </Button>
        </div>
      </div>

      {/* Integration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {integrations.map((integration) => {
          const Icon = integration.icon;
          return (
            <Card 
              key={integration.name}
              className="bg-surface shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              data-testid={`integration-${integration.name.toLowerCase()}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${integration.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">
                        {integration.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {integration.category}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getStatusIcon(integration.status)}
                    <span className="text-xs text-gray-500">
                      {getStatusText(integration.status)}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 mb-3">
                  {integration.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Metrics:</span>
                    <span className="text-gray-700 font-medium">{integration.metrics}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Last sync:</span>
                    <span className="text-gray-700">{integration.lastSync}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-100">
                  {integration.status === "connected" ? (
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1 text-xs">
                        Configure
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 text-xs">
                        View Data
                      </Button>
                    </div>
                  ) : integration.status === "pending" ? (
                    <Button size="sm" className="w-full text-xs bg-yellow-600 hover:bg-yellow-700">
                      Complete Setup
                    </Button>
                  ) : (
                    <Button size="sm" className="w-full text-xs" data-testid={`connect-${integration.name.toLowerCase()}`}>
                      Connect
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Integration Stats */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Real-time Data Pipeline
                </p>
                <p className="text-xs text-gray-600">
                  {connectedCount} active connections streaming live data • Processing 50K+ events/hour
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              Operational
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}