import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { CategoryEmissions } from "./EmissionsCalculator";
import { TrendingDown, Minus } from "lucide-react";

interface EmissionsTableProps {
  categoryData: CategoryEmissions[];
}

export function EmissionsTable({ categoryData }: EmissionsTableProps) {
  // Filter out categories with zero emissions
  const activeCategories = categoryData.filter(cat => cat.baseline > 0 || cat.optimized > 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Detailed Breakdown</CardTitle>
        <CardDescription>Emissions by category with optimization impact</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Baseline (tons CO₂e)</TableHead>
              <TableHead className="text-right">Optimized (tons CO₂e)</TableHead>
              <TableHead className="text-right">Savings</TableHead>
              <TableHead className="text-right">% Change</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeCategories.map((cat, index) => {
              const savings = cat.baseline - cat.optimized;
              const percentChange = cat.baseline > 0 ? ((savings / cat.baseline) * 100) : 0;
              
              return (
                <TableRow key={index}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: cat.color }}
                      />
                      {cat.category}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {cat.baseline.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    {cat.optimized.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    {savings > 0.001 ? (
                      <span className="text-green-600">
                        -{savings.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">
                        0.00
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {percentChange > 0.1 ? (
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        <TrendingDown className="h-3 w-3 mr-1" />
                        {percentChange.toFixed(1)}%
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-muted-foreground">
                        <Minus className="h-3 w-3 mr-1" />
                        0%
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
            {activeCategories.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground h-24">
                  No emissions data available. Enter activity data to see the breakdown.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
