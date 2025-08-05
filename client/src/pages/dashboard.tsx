import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/topbar";
import KpiCards from "@/components/dashboard/kpi-cards";
import ChartsSection from "@/components/dashboard/charts-section";
import InsightsSection from "@/components/dashboard/insights-section";
import DataTable from "@/components/dashboard/data-table";
import NaturalLanguageQuery from "@/components/ai/natural-language-query";
import SaaSMetrics from "@/components/saas/saas-metrics";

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
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <ChartsSection />
            </div>
            <div>
              <NaturalLanguageQuery />
            </div>
          </div>
          
          <SaaSMetrics />
          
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
