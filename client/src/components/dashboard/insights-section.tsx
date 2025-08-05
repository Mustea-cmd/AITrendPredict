import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Lightbulb } from "lucide-react";
import FileUpload from "@/components/ui/file-upload";
import type { MlModel, Insight, Dataset } from "@shared/schema";

interface InsightsSectionProps {
  mlModels: MlModel[];
  insights: Insight[];
  datasets: Dataset[];
  isLoading: boolean;
}

export default function InsightsSection({ mlModels, insights, datasets, isLoading }: InsightsSectionProps) {
  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 90) return "text-success";
    if (accuracy >= 80) return "text-warning";
    return "text-red-500";
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case "opportunity":
        return "bg-blue-50 border-l-4 border-primary";
      case "warning":
        return "bg-amber-50 border-l-4 border-warning";
      case "trend":
        return "bg-green-50 border-l-4 border-success";
      default:
        return "bg-gray-50 border-l-4 border-gray-300";
    }
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case "high":
        return "text-primary";
      case "medium":
        return "text-warning";
      case "low":
        return "text-red-500";
      default:
        return "text-gray-500";
    }
  };

  const getProcessingProgress = (status: string) => {
    switch (status) {
      case "completed":
        return 100;
      case "processing":
        return 75;
      case "pending":
        return 25;
      default:
        return 0;
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8" data-testid="insights-section-loading">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="p-6">
            <CardContent className="p-0">
              <Skeleton className="h-6 w-32 mb-4" />
              <div className="space-y-4">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8" data-testid="insights-section">
      {/* ML Model Performance */}
      <Card className="bg-surface shadow-sm border border-gray-200">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900" data-testid="ml-models-title">
              ML Models
            </CardTitle>
            <Badge variant="secondary" className="bg-success/10 text-success">
              Active
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {mlModels.map((model) => (
            <div 
              key={model.id} 
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              data-testid={`ml-model-${model.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div>
                <p className="text-sm font-medium text-gray-900">{model.name}</p>
                <p className="text-xs text-gray-500">{model.type}</p>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${getAccuracyColor(parseFloat(model.accuracy))}`}>
                  {model.accuracy}%
                </p>
                <p className="text-xs text-gray-500">Accuracy</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Insights */}
      <Card className="bg-surface shadow-sm border border-gray-200">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900" data-testid="ai-insights-title">
              AI Insights
            </CardTitle>
            <Lightbulb className="text-amber-500 w-5 h-5" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {insights.map((insight) => (
            <div 
              key={insight.id} 
              className={`p-3 rounded ${getInsightColor(insight.type)}`}
              data-testid={`insight-${insight.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <p className="text-sm font-medium text-gray-900">{insight.title}</p>
              <p className="text-xs text-gray-600 mt-1">{insight.description}</p>
              <span className={`text-xs font-medium ${getConfidenceColor(insight.confidence)}`}>
                {insight.confidence.charAt(0).toUpperCase() + insight.confidence.slice(1)} Confidence
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Data Processing Status */}
      <Card className="bg-surface shadow-sm border border-gray-200">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900" data-testid="data-pipeline-title">
              Data Pipeline
            </CardTitle>
            <div className="w-2 h-2 bg-success rounded-full"></div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Sales Data</span>
              <div className="flex items-center space-x-2">
                <div className="w-16 bg-gray-200 rounded-full h-2">
                  <div className="bg-success h-2 rounded-full w-full"></div>
                </div>
                <span className="text-xs text-success">✓</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">User Analytics</span>
              <div className="flex items-center space-x-2">
                <div className="w-16 bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: "75%" }}></div>
                </div>
                <span className="text-xs text-primary">75%</span>
              </div>
            </div>
            {datasets.map((dataset) => (
              <div key={dataset.id} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{dataset.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        dataset.status === "completed" ? "bg-success" :
                        dataset.status === "processing" ? "bg-primary animate-pulse" :
                        dataset.status === "failed" ? "bg-red-500" :
                        "bg-warning"
                      }`}
                      style={{ width: `${getProcessingProgress(dataset.status)}%` }}
                    ></div>
                  </div>
                  <span className={`text-xs ${
                    dataset.status === "completed" ? "text-success" :
                    dataset.status === "processing" ? "text-primary" :
                    dataset.status === "failed" ? "text-red-500" :
                    "text-warning"
                  }`}>
                    {dataset.status === "completed" ? "✓" : `${getProcessingProgress(dataset.status)}%`}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          {/* Upload New Data */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <FileUpload />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
