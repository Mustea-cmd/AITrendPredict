import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import IntegrationHub from "@/components/integrations/integration-hub";
import PredictiveAnalytics from "@/components/predictive/predictive-analytics";
import TeamFeatures from "@/components/collaboration/team-features";
import MobileDashboard from "@/components/mobile/mobile-dashboard";
import WhiteLabel from "@/components/enterprise/white-label";
import MultiLanguage from "@/components/global/multi-language";
import PricingStrategy from "@/components/competitive/pricing-strategy";
import {
  Sparkles,
  Users,
  Smartphone,
  Globe,
  Code,
  Zap,
  ArrowLeft
} from "lucide-react";

const featureTabs = [
  {
    id: "integrations",
    label: "Integrations",
    icon: Zap,
    description: "Connect 100+ data sources",
    component: IntegrationHub
  },
  {
    id: "predictive",
    label: "AI Predictions", 
    icon: Sparkles,
    description: "ML-powered forecasting",
    component: PredictiveAnalytics
  },
  {
    id: "collaboration",
    label: "Team Features",
    icon: Users,
    description: "Real-time collaboration",
    component: TeamFeatures
  },
  {
    id: "mobile",
    label: "Mobile Experience",
    icon: Smartphone,
    description: "Executive mobile dashboard",
    component: MobileDashboard
  },
  {
    id: "enterprise",
    label: "White-Label",
    icon: Code,
    description: "Embedded analytics",
    component: WhiteLabel
  },
  {
    id: "global",
    label: "Global Market",
    icon: Globe,
    description: "Multi-language support",
    component: MultiLanguage
  },
  {
    id: "pricing",
    label: "Pricing Strategy",
    icon: Users,
    description: "Competitive market positioning",
    component: PricingStrategy
  }
];

export default function AdvancedFeatures() {
  const [activeTab, setActiveTab] = useState("integrations");

  const activeFeature = featureTabs.find(tab => tab.id === activeTab);
  const ActiveComponent = activeFeature?.component || IntegrationHub;

  return (
    <div className="min-h-screen bg-gray-50" data-testid="advanced-features">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => window.history.back()}
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Advanced Features
              </h1>
              <p className="text-sm text-gray-500">
                Enterprise-grade capabilities for global competitiveness
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-purple-100 text-purple-600">
            Enterprise Ready
          </Badge>
        </div>
      </div>

      {/* Feature Navigation */}
      <div className="px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Tab Navigation */}
          <div className="bg-white rounded-lg border border-gray-200 p-1">
            <TabsList className="grid w-full grid-cols-7 gap-1 bg-transparent">
              {featureTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger 
                    key={tab.id}
                    value={tab.id}
                    className="flex flex-col items-center space-y-1 p-3 data-[state=active]:bg-primary data-[state=active]:text-white"
                    data-testid={`tab-${tab.id}`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs font-medium">{tab.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          {/* Feature Description */}
          <Card className="bg-white border border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                {activeFeature && (
                  <>
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <activeFeature.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {activeFeature.label}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {activeFeature.description}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Feature Content */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            {featureTabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="mt-0">
                <tab.component />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>

      {/* Feature Overview Cards */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featureTabs.map((feature) => {
            const Icon = feature.icon;
            const isActive = activeTab === feature.id;
            return (
              <Card 
                key={feature.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  isActive 
                    ? 'border-primary bg-primary/5' 
                    : 'border-gray-200 bg-white'
                }`}
                onClick={() => setActiveTab(feature.id)}
                data-testid={`feature-card-${feature.id}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isActive 
                        ? 'bg-primary text-white' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {feature.label}
                      </p>
                      <p className="text-xs text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}