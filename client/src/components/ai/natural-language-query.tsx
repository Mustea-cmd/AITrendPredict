import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Send, TrendingUp, Users, DollarSign } from "lucide-react";

const sampleQueries = [
  "Show me revenue trends for the last 6 months",
  "Which customers are at risk of churning?",
  "What's our best performing product segment?",
  "Compare this quarter vs last quarter performance"
];

const mockInsights = [
  {
    query: "Show me revenue trends for the last 6 months",
    insight: "Revenue has grown 23% over the last 6 months, with strongest growth in Q3 (+18% MoM). The trend indicates continued upward trajectory.",
    confidence: "high",
    metrics: ["$2.4M current revenue", "+23% growth", "18% MoM in Q3"]
  }
];

export default function NaturalLanguageQuery() {
  const [query, setQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [insights, setInsights] = useState<typeof mockInsights>([]);

  const handleSubmit = async (queryText: string) => {
    setIsProcessing(true);
    setQuery(queryText);
    
    // Simulate AI processing
    setTimeout(() => {
      const mockResult = mockInsights.find(insight => 
        insight.query.toLowerCase().includes(queryText.toLowerCase().split(' ')[0])
      ) || mockInsights[0];
      
      setInsights([mockResult]);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <Card className="bg-surface shadow-sm border border-gray-200" data-testid="ai-query-panel">
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          <CardTitle className="text-lg font-semibold text-gray-900">
            Ask Augie AI
          </CardTitle>
          <Badge variant="secondary" className="bg-purple-100 text-purple-600">
            Beta
          </Badge>
        </div>
        <p className="text-sm text-gray-500">
          Ask questions about your data in plain English
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Query Input */}
        <div className="flex space-x-2">
          <Input
            placeholder="Ask anything about your analytics data..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit(query)}
            className="flex-1"
            data-testid="ai-query-input"
          />
          <Button 
            onClick={() => handleSubmit(query)}
            disabled={!query.trim() || isProcessing}
            className="bg-purple-600 hover:bg-purple-700"
            data-testid="button-ask-ai"
          >
            {isProcessing ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Sample Queries */}
        <div className="space-y-2">
          <p className="text-xs text-gray-500">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {sampleQueries.map((sampleQuery, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleSubmit(sampleQuery)}
                className="text-xs"
                data-testid={`sample-query-${index}`}
              >
                {sampleQuery}
              </Button>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        {insights.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-gray-200">
            {insights.map((insight, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 mb-1">
                      AI Insight
                    </p>
                    <p className="text-sm text-gray-700">
                      {insight.insight}
                    </p>
                    <div className="flex items-center mt-2 space-x-4">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${
                          insight.confidence === 'high' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {insight.confidence} confidence
                      </Badge>
                    </div>
                  </div>
                </div>
                
                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-2 ml-11">
                  {insight.metrics.map((metric, metricIndex) => (
                    <div 
                      key={metricIndex}
                      className="p-2 bg-gray-50 rounded text-center"
                    >
                      <p className="text-xs font-medium text-gray-900">
                        {metric}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}