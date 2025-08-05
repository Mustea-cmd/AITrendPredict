import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function TopBar() {
  const { toast } = useToast();

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your report is being generated and will be available for download shortly.",
    });
  };

  return (
    <header className="bg-surface shadow-sm border-b border-gray-200 px-6 py-4" data-testid="top-bar">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900" data-testid="page-title">
            Analytics Dashboard
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Real-time insights and predictive analytics
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {/* Data Refresh Indicator */}
          <div className="flex items-center space-x-2 text-sm text-gray-500" data-testid="live-indicator">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span>Live Data</span>
          </div>
          
          {/* Time Range Selector */}
          <Select defaultValue="7days" data-testid="time-range-selector">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>

          {/* Export Button */}
          <Button 
            onClick={handleExport}
            className="bg-primary hover:bg-blue-700 text-white font-medium"
            data-testid="button-export"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>
    </header>
  );
}
