import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export default function ChartsSection() {
  const { data: revenueData, isLoading: revenueLoading } = useQuery({
    queryKey: ["/api/chart-data/revenue"],
  });

  const { data: segmentationData, isLoading: segmentationLoading } = useQuery({
    queryKey: ["/api/chart-data/segmentation"],
  });

  const formatRevenueData = () => {
    if (!revenueData || !revenueData.labels || !revenueData.datasets) return [];
    
    return revenueData.labels.map((label: string, index: number) => ({
      month: label,
      actual: revenueData.datasets[0]?.data[index] || 0,
      predicted: revenueData.datasets[1]?.data[index] || 0,
    }));
  };

  const formatSegmentationData = () => {
    if (!segmentationData || !segmentationData.labels || !segmentationData.datasets) return [];
    
    return segmentationData.labels.map((label: string, index: number) => ({
      name: label,
      value: segmentationData.datasets[0]?.data[index] || 0,
      color: segmentationData.datasets[0]?.backgroundColor[index] || '#8884d8',
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" data-testid="charts-section">
      {/* Revenue Trend Chart */}
      <Card className="bg-surface shadow-sm border border-gray-200">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900" data-testid="revenue-chart-title">
              Revenue Trends
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="text-sm">
                Actual
              </Button>
              <Button size="sm" className="text-sm bg-primary text-white">
                Predicted
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64" data-testid="revenue-chart">
            {revenueLoading ? (
              <Skeleton className="h-full w-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formatRevenueData()}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="hsl(207, 90%, 54%)" 
                    strokeWidth={2}
                    name="Actual Revenue"
                    dot={{ fill: "hsl(207, 90%, 54%)", strokeWidth: 2 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="hsl(24, 95%, 53%)" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Predicted Revenue"
                    dot={{ fill: "hsl(24, 95%, 53%)", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>

      {/* User Segmentation Chart */}
      <Card className="bg-surface shadow-sm border border-gray-200">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900" data-testid="segmentation-chart-title">
              User Segmentation
            </CardTitle>
            <Button variant="ghost" size="sm">
              <span className="sr-only">More options</span>
              <span className="text-gray-500">⋯</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64" data-testid="segmentation-chart">
            {segmentationLoading ? (
              <Skeleton className="h-full w-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={formatSegmentationData()}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {formatSegmentationData().map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
