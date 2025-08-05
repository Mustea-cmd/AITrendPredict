import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/topbar";
import KpiCards from "@/components/dashboard/kpi-cards";
import ChartsSection from "@/components/dashboard/charts-section";
import InsightsSection from "@/components/dashboard/insights-section";
import DataTable from "@/components/dashboard/data-table";

export default function Dashboard() {
  const { data: kpiMetrics, isLoading: kpiLoading } = useQuery({
    queryKey: ["/api/kpi-metrics"],
  });

  const { data: mlModels, isLoading: modelsLoading } = useQuery({
    queryKey: ["/api/ml-models"],
  });

  const { data: insights, isLoading: insightsLoading } = useQuery({
    queryKey: ["/api/insights"],
  });

  const { data: datasets, isLoading: datasetsLoading } = useQuery({
    queryKey: ["/api/datasets"],
  });

  return (
    <div className="min-h-screen flex" data-testid="dashboard-layout">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <TopBar />
        
        <main className="flex-1 p-6 overflow-auto" data-testid="main-content">
          <KpiCards 
            metrics={kpiMetrics || []} 
            isLoading={kpiLoading}
          />
          
          <ChartsSection />
          
          <InsightsSection 
            mlModels={mlModels || []}
            insights={insights || []}
            datasets={datasets || []}
            isLoading={modelsLoading || insightsLoading || datasetsLoading}
          />
          
          <DataTable />
        </main>
      </div>
    </div>
  );
}
