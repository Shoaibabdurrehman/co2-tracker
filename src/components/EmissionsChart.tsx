import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { CategoryEmissions } from "./EmissionsCalculator";

interface EmissionsChartProps {
  categoryData: CategoryEmissions[];
  totalBaseline: number;
  totalOptimized: number;
}

export function EmissionsChart({ categoryData, totalBaseline, totalOptimized }: EmissionsChartProps) {
  // Prepare pie chart data (shares by category - using optimized values)
  const pieData = categoryData
    .filter(cat => cat.optimized > 0)
    .map(cat => ({
      name: cat.category,
      value: cat.optimized,
      color: cat.color
    }));

  // Prepare bar chart data (baseline vs optimized)
  const barData = [
    {
      name: 'Baseline',
      emissions: totalBaseline
    },
    {
      name: 'Optimized',
      emissions: totalOptimized
    }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-foreground">
            {payload[0].name}: <span style={{ fontWeight: 600 }}>{payload[0].value.toFixed(2)} tons CO₂e</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Pie Chart - Shares by Category */}
      <Card>
        <CardHeader>
          <CardTitle>Emissions by Category</CardTitle>
          <CardDescription>Distribution of optimized CO₂ emissions (tons CO₂e)</CardDescription>
        </CardHeader>
        <CardContent>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => percent > 0.05 ? `${name} ${(percent * 100).toFixed(0)}%` : ''}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value, entry: any) => `${value}: ${entry.payload.value.toFixed(2)} tons`}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[350px] text-muted-foreground">
              No emissions data to display
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bar Chart - Baseline vs Optimized */}
      <Card>
        <CardHeader>
          <CardTitle>Baseline vs Optimized</CardTitle>
          <CardDescription>Total emissions comparison (tons CO₂e)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip 
                formatter={(value: number) => `${value.toFixed(2)} tons CO₂e`}
                contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
              />
              <Bar dataKey="emissions" radius={[8, 8, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : '#10b981'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
