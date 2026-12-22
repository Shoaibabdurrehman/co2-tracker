import { useState } from "react";
import { EmissionsForm, EmissionData } from "./components/EmissionsForm";
import { EmissionsChart } from "./components/EmissionsChart";
import { EmissionsSummary } from "./components/EmissionsSummary";
import { EmissionsTable } from "./components/EmissionsTable";
import { calculateEmissions } from "./components/EmissionsCalculator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Leaf } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./components/ui/alert";

// Sample data matching the model
const initialData: EmissionData = {
  cars_km: 50000,
  trucks_km: 120000,
  buses_km: 30000,
  forklifts_hr: 2000,
  planes_hr: 150,
  lighting_kwh: 80000,
  heating_kwh: 150000,
  cooling_kwh: 60000,
  computing_kwh: 45000,
  subcontractors_tons: 5.5,
  ev_share: 20,
  km_reduction: 10,
  plane_activity_percent: 100
};

export default function App() {
  const [data, setData] = useState<EmissionData>(initialData);
  
  const results = calculateEmissions(data);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <Leaf className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <h1>Green Logistics Tracker</h1>
              <p className="text-muted-foreground">
                Track and optimize your company's CO₂ emissions
              </p>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Alert>
          <Leaf className="h-4 w-4" />
          <AlertTitle>Base Formula</AlertTitle>
          <AlertDescription>
            Emissions (kg CO₂e) = Activity Data × Emission Factor → tons CO₂e = kg ÷ 1000
          </AlertDescription>
        </Alert>

        {/* Summary Cards */}
        <EmissionsSummary 
          totalBaseline={results.totalBaseline}
          totalOptimized={results.totalOptimized}
          savings={results.savings}
          savingsPercent={results.savingsPercent}
        />

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="data">Activity Data</TabsTrigger>
            <TabsTrigger value="breakdown">Detailed Breakdown</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <EmissionsChart 
              categoryData={results.categoryData}
              totalBaseline={results.totalBaseline}
              totalOptimized={results.totalOptimized}
            />
          </TabsContent>

          <TabsContent value="data">
            <EmissionsForm data={data} onChange={setData} />
          </TabsContent>

          <TabsContent value="breakdown">
            <EmissionsTable categoryData={results.categoryData} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
