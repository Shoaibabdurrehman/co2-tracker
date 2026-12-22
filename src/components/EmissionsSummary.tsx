import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Leaf, TrendingDown, Scale, Target } from "lucide-react";

interface EmissionsSummaryProps {
  totalBaseline: number;
  totalOptimized: number;
  savings: number;
  savingsPercent: number;
}

export function EmissionsSummary({ totalBaseline, totalOptimized, savings, savingsPercent }: EmissionsSummaryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>Baseline Emissions</CardTitle>
          <Scale className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <div className="text-red-600" style={{ fontSize: '24px', fontWeight: 600 }}>
              {totalBaseline.toFixed(2)}
            </div>
            <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
              tons CO₂e/year
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>Optimized Emissions</CardTitle>
          <Leaf className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <div className="text-green-600" style={{ fontSize: '24px', fontWeight: 600 }}>
              {totalOptimized.toFixed(2)}
            </div>
            <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
              tons CO₂e/year
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>Potential Savings</CardTitle>
          <TrendingDown className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <div className="text-blue-600" style={{ fontSize: '24px', fontWeight: 600 }}>
              {savings.toFixed(2)}
            </div>
            <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
              tons CO₂e/year
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>Reduction Rate</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <div className="text-purple-600" style={{ fontSize: '24px', fontWeight: 600 }}>
              {savingsPercent.toFixed(1)}%
            </div>
            <p className="text-muted-foreground" style={{ fontSize: '14px' }}>
              emissions reduced
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
