import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Target,
  Brain,
  Clock,
  Users,
  DollarSign,
  Calendar
} from "lucide-react";

const predictions = [
  {
    id: "revenue-forecast",
    title: "Q4 Revenue Forecast",
    prediction: "$3.2M",
    confidence: 94,
    change: "+18.5%",
    changeType: "increase",
    timeframe: "Next Quarter",
    description: "Based on current growth trends and seasonal patterns",
    factors: ["Seasonal uptick", "Product launch impact", "Market expansion"],
    risk: "low",
    icon: DollarSign
  },
  {
    id: "churn-prediction", 
    title: "Customer Churn Risk",
    prediction: "23 customers",
    confidence: 87,
    change: "2.4% rate",
    changeType: "neutral",
    timeframe: "Next 30 days",
    description: "Enterprise segment showing higher churn probability",
    factors: ["Usage decline", "Support tickets", "Payment delays"],
    risk: "medium",
    icon: Users
  },
  {
    id: "demand-forecast",
    title: "Product Demand",
    prediction: "156% spike",
    confidence: 78,
    change: "+156%",
    changeType: "increase", 
    timeframe: "Black Friday",
    description: "Expected demand surge during holiday season",
    factors: ["Historical data", "Market trends", "Inventory levels"],
    risk: "low",
    icon: TrendingUp
  },
  {
    id: "market-opportunity",
    title: "Market Expansion",
    prediction: "$890K opportunity",
    confidence: 71,
    change: "+45%",
    changeType: "increase",
    timeframe: "Next 6 months", 
    description: "European market showing strong adoption signals",
    factors: ["Regional trends", "Competitor analysis", "Local demand"],
    risk: "medium",
    icon: Target
  }
];

const getRiskColor = (risk: string) => {
  switch (risk) {
    case "low":
      return "bg-green-100 text-green-700";
    case "medium":
      return "bg-yellow-100 text-yellow-700";
    case "high":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const getConfidenceColor = (confidence: number) => {
  if (confidence >= 90) return "text-green-600";
  if (confidence >= 75) return "text-blue-600";
  if (confidence >= 60) return "text-yellow-600";
  return "text-red-600";
};

const getTrendIcon = (changeType: string) => {
  switch (changeType) {
    case "increase":
      return <TrendingUp className="w-4 h-4 text-green-600" />;
    case "decrease":
      return <TrendingDown className="w-4 h-4 text-red-600" />;
    default:
      return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
  }
};

export default function PredictiveAnalytics() {
  return (
    <div className="space-y-6" data-testid="predictive-analytics">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Predictive Analytics</h3>
          <p className="text-sm text-gray-500">AI-powered forecasts and trend predictions</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="secondary" className="bg-purple-100 text-purple-600">
            <Brain className="w-3 h-3 mr-1" />
            AI Powered
          </Badge>
          <Button variant="outline" size="sm" data-testid="button-retrain-models">
            <Clock className="w-4 h-4 mr-2" />
            Retrain Models
          </Button>
        </div>
      </div>

      {/* Predictions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {predictions.map((prediction) => {
          const Icon = prediction.icon;
          return (
            <Card 
              key={prediction.id}
              className="bg-surface shadow-sm border border-gray-200"
              data-testid={`prediction-${prediction.id}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold text-gray-900">
                        {prediction.title}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge 
                          variant="secondary" 
                          className={getRiskColor(prediction.risk)}
                        >
                          {prediction.risk} risk
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {prediction.timeframe}
                        </span>
                      </div>
                    </div>
                  </div>
                  {getTrendIcon(prediction.changeType)}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Prediction Value */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {prediction.prediction}
                    </p>
                    <p className="text-sm text-gray-600">
                      {prediction.change} vs current
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${getConfidenceColor(prediction.confidence)}`}>
                      {prediction.confidence}%
                    </p>
                    <p className="text-xs text-gray-500">Confidence</p>
                  </div>
                </div>

                {/* Confidence Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Model Confidence</span>
                    <span className="text-gray-700 font-medium">{prediction.confidence}%</span>
                  </div>
                  <Progress value={prediction.confidence} className="h-2" />
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600">
                  {prediction.description}
                </p>

                {/* Key Factors */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-gray-700">Key Factors:</p>
                  <div className="flex flex-wrap gap-1">
                    {prediction.factors.map((factor, index) => (
                      <Badge 
                        key={index}
                        variant="outline" 
                        className="text-xs px-2 py-1"
                      >
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 text-xs">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 text-xs">
                    Create Alert
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Model Performance Summary */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  ML Models Performance
                </p>
                <p className="text-xs text-gray-600">
                  4 active models • Average accuracy: 82.5% • Last updated: 2 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <p className="text-lg font-bold text-purple-600">94.2%</p>
                <p className="text-xs text-gray-500">Revenue Model</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-blue-600">87.8%</p>
                <p className="text-xs text-gray-500">Churn Model</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-green-600">76.5%</p>
                <p className="text-xs text-gray-500">Demand Model</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}