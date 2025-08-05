import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Users, Target, Zap } from "lucide-react";

const saasMetrics = [
  {
    id: "mrr",
    name: "Monthly Recurring Revenue",
    value: "$847K",
    change: "+18.2%",
    changeType: "increase",
    trend: "up",
    icon: DollarSign,
    description: "Predictable monthly subscription revenue",
    benchmark: "Target: $1M by Q4"
  },
  {
    id: "ltv",
    name: "Customer Lifetime Value", 
    value: "$12,450",
    change: "+24.5%",
    changeType: "increase", 
    trend: "up",
    icon: Target,
    description: "Average revenue per customer over their lifecycle",
    benchmark: "Industry avg: $8,200"
  },
  {
    id: "cac",
    name: "Customer Acquisition Cost",
    value: "$385",
    change: "-12.3%",
    changeType: "decrease",
    trend: "down", 
    icon: Users,
    description: "Cost to acquire a new paying customer",
    benchmark: "Target: <$300"
  },
  {
    id: "churn",
    name: "Monthly Churn Rate",
    value: "2.4%",
    change: "-0.8%",
    changeType: "decrease",
    trend: "down",
    icon: TrendingDown,
    description: "Percentage of customers canceling monthly",
    benchmark: "Healthy: <5%"
  },
  {
    id: "nrr",
    name: "Net Retention Rate",
    value: "118%",
    change: "+3.2%", 
    changeType: "increase",
    trend: "up",
    icon: TrendingUp,
    description: "Revenue retention + expansion from existing customers",
    benchmark: "Excellent: >110%"
  },
  {
    id: "ltv-cac",
    name: "LTV:CAC Ratio",
    value: "32.3:1",
    change: "+8.7%",
    changeType: "increase",
    trend: "up", 
    icon: Zap,
    description: "Customer lifetime value vs acquisition cost efficiency",
    benchmark: "Healthy: >3:1"
  }
];

export default function SaaSMetrics() {
  return (
    <div className="space-y-6" data-testid="saas-metrics">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">SaaS Performance</h3>
          <p className="text-sm text-gray-500">Key subscription business metrics</p>
        </div>
        <Badge variant="secondary" className="bg-blue-100 text-blue-700">
          Real-time
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {saasMetrics.map((metric) => {
          const Icon = metric.icon;
          const isPositiveTrend = metric.changeType === "increase";
          const trendColor = isPositiveTrend ? "text-green-600" : "text-red-600";
          const trendBg = isPositiveTrend ? "bg-green-50" : "bg-red-50";
          
          return (
            <Card 
              key={metric.id} 
              className="bg-surface shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${trendBg}`}>
                      <Icon className={`w-5 h-5 ${trendColor}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        {metric.name}
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        {metric.value}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${trendColor}`}>
                      {metric.change}
                    </span>
                    <span className="text-xs text-gray-500">vs last month</span>
                  </div>
                  
                  <p className="text-xs text-gray-500">
                    {metric.description}
                  </p>
                  
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs text-gray-400">
                      {metric.benchmark}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Performance Summary */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Strong SaaS Performance
              </p>
              <p className="text-xs text-gray-600">
                All key metrics trending positively with healthy unit economics. 
                LTV:CAC ratio indicates strong product-market fit.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}