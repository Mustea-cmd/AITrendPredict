import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DollarSign, Users, Percent, Brain } from "lucide-react";
import type { KpiMetric } from "@shared/schema";

interface KpiCardsProps {
  metrics: KpiMetric[];
  isLoading: boolean;
}

const iconMap = {
  "dollar-sign": DollarSign,
  "users": Users,
  "percentage": Percent,
  "brain": Brain,
};

const colorMap = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-orange-100 text-orange-600",
  success: "bg-green-100 text-green-600",
  purple: "bg-purple-100 text-purple-600",
};

export default function KpiCards({ metrics, isLoading }: KpiCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-testid="kpi-cards-loading">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="p-6">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-4 w-20" />
                </div>
                <Skeleton className="h-12 w-12 rounded-lg" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-testid="kpi-cards">
      {metrics.map((metric) => {
        const Icon = iconMap[metric.icon as keyof typeof iconMap] || DollarSign;
        const colorClass = colorMap[metric.color as keyof typeof colorMap] || colorMap.primary;
        const isIncrease = metric.changeType === "increase";
        
        return (
          <Card key={metric.id} className="bg-surface shadow-sm border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600" data-testid={`kpi-name-${metric.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {metric.name}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-1" data-testid={`kpi-value-${metric.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {metric.value}
                  </p>
                  <div className="flex items-center mt-2">
                    <span 
                      className={`text-sm font-medium ${
                        isIncrease ? "text-success" : "text-red-500"
                      }`}
                      data-testid={`kpi-change-${metric.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {metric.change}
                    </span>
                    <span className="text-gray-500 text-sm ml-1">vs last month</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
