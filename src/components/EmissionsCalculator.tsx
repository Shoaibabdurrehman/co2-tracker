import { EmissionData } from "./EmissionsForm";

export interface CategoryEmissions {
  category: string;
  baseline: number;
  optimized: number;
  color: string;
}

export function calculateEmissions(data: EmissionData) {
  // Baseline calculations (no optimizations)
  const baseline = {
    cars: (data.cars_km * 0.18) / 1000,
    trucks: (data.trucks_km * 0.90) / 1000,
    buses: (data.buses_km * 1.10) / 1000,
    forklifts: (data.forklifts_hr * 4.0) / 1000,
    planes: (data.planes_hr * 9000) / 1000,
    lighting: (data.lighting_kwh * 0.42) / 1000,
    heating: (data.heating_kwh * 0.20) / 1000,
    cooling: (data.cooling_kwh * 0.42) / 1000,
    computing: (data.computing_kwh * 0.42) / 1000,
    subcontractors: data.subcontractors_tons
  };

  // Optimized calculations (with slider effects)
  const optimized = {
    // Cars: ((Cars_km × 0.18) × (1 - 0.7×EV/100) × (1 - KMRed/100)) ÷ 1000
    cars: ((data.cars_km * 0.18) * (1 - 0.7 * data.ev_share / 100) * (1 - data.km_reduction / 100)) / 1000,
    trucks: baseline.trucks,
    buses: baseline.buses,
    forklifts: baseline.forklifts,
    // Planes: ((Planes_hr × 9000) × (PlaneActivityPercent/100)) ÷ 1000
    planes: ((data.planes_hr * 9000) * (data.plane_activity_percent / 100)) / 1000,
    lighting: baseline.lighting,
    heating: baseline.heating,
    cooling: baseline.cooling,
    computing: baseline.computing,
    subcontractors: baseline.subcontractors
  };

  const categoryData: CategoryEmissions[] = [
    { category: 'Cars', baseline: baseline.cars, optimized: optimized.cars, color: '#10b981' },
    { category: 'Trucks', baseline: baseline.trucks, optimized: optimized.trucks, color: '#3b82f6' },
    { category: 'Buses', baseline: baseline.buses, optimized: optimized.buses, color: '#6366f1' },
    { category: 'Forklifts', baseline: baseline.forklifts, optimized: optimized.forklifts, color: '#8b5cf6' },
    { category: 'Cargo Planes', baseline: baseline.planes, optimized: optimized.planes, color: '#f59e0b' },
    { category: 'Office Lighting', baseline: baseline.lighting, optimized: optimized.lighting, color: '#eab308' },
    { category: 'Heating', baseline: baseline.heating, optimized: optimized.heating, color: '#ef4444' },
    { category: 'Cooling (A/C)', baseline: baseline.cooling, optimized: optimized.cooling, color: '#06b6d4' },
    { category: 'Computing (IT)', baseline: baseline.computing, optimized: optimized.computing, color: '#64748b' },
    { category: 'Subcontractors', baseline: baseline.subcontractors, optimized: optimized.subcontractors, color: '#14b8a6' }
  ];

  const totalBaseline = Object.values(baseline).reduce((sum, val) => sum + val, 0);
  const totalOptimized = Object.values(optimized).reduce((sum, val) => sum + val, 0);
  const savings = totalBaseline - totalOptimized;
  const savingsPercent = totalBaseline > 0 ? (savings / totalBaseline) * 100 : 0;

  return {
    categoryData,
    totalBaseline,
    totalOptimized,
    savings,
    savingsPercent
  };
}
