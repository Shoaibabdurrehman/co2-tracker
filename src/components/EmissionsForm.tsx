import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { Car, Truck, Bus, Forklift, Plane, Lightbulb, Flame, Wind, Cpu, Users } from "lucide-react";

export interface EmissionData {
  cars_km: number;
  trucks_km: number;
  buses_km: number;
  forklifts_hr: number;
  planes_hr: number;
  lighting_kwh: number;
  heating_kwh: number;
  cooling_kwh: number;
  computing_kwh: number;
  subcontractors_tons: number;
  // Optimization parameters
  ev_share: number; // 0-100%
  km_reduction: number; // 0-100%
  plane_activity_percent: number; // 0-100%
}

interface EmissionsFormProps {
  data: EmissionData;
  onChange: (data: EmissionData) => void;
}

const categoryConfig = [
  {
    key: 'cars_km',
    icon: Car,
    label: 'Cars',
    unit: 'km/year',
    color: 'text-green-600',
    factor: 0.18,
    hasOptimization: true
  },
  {
    key: 'trucks_km',
    icon: Truck,
    label: 'Trucks',
    unit: 'km/year',
    color: 'text-blue-600',
    factor: 0.90
  },
  {
    key: 'buses_km',
    icon: Bus,
    label: 'Buses',
    unit: 'km/year',
    color: 'text-indigo-600',
    factor: 1.10
  },
  {
    key: 'forklifts_hr',
    icon: Forklift,
    label: 'Forklifts',
    unit: 'hours/year',
    color: 'text-purple-600',
    factor: 4.0
  },
  {
    key: 'planes_hr',
    icon: Plane,
    label: 'Cargo Planes',
    unit: 'hours/year',
    color: 'text-orange-600',
    factor: 9000,
    hasOptimization: true
  },
  {
    key: 'lighting_kwh',
    icon: Lightbulb,
    label: 'Office Lighting',
    unit: 'kWh/year',
    color: 'text-yellow-600',
    factor: 0.42
  },
  {
    key: 'heating_kwh',
    icon: Flame,
    label: 'Heating',
    unit: 'kWh-th/year',
    color: 'text-red-600',
    factor: 0.20
  },
  {
    key: 'cooling_kwh',
    icon: Wind,
    label: 'Cooling (A/C)',
    unit: 'kWh/year',
    color: 'text-cyan-600',
    factor: 0.42
  },
  {
    key: 'computing_kwh',
    icon: Cpu,
    label: 'Computing (IT)',
    unit: 'kWh/year',
    color: 'text-slate-600',
    factor: 0.42
  },
  {
    key: 'subcontractors_tons',
    icon: Users,
    label: 'Subcontractors',
    unit: 'tons/year',
    color: 'text-teal-600',
    factor: 1,
    isDirect: true
  }
];

export function EmissionsForm({ data, onChange }: EmissionsFormProps) {
  const handleChange = (key: keyof EmissionData, value: number) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="space-y-6">
      {/* Activity Data Inputs */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Data</CardTitle>
          <CardDescription>Enter your company's annual activity data for each category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            {categoryConfig.map((config) => {
              const Icon = config.icon;
              const value = data[config.key as keyof EmissionData] as number;
              
              return (
                <div key={config.key} className="space-y-2">
                  <Label htmlFor={config.key} className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${config.color}`} />
                    {config.label}
                  </Label>
                  <Input
                    id={config.key}
                    type="number"
                    min="0"
                    step="0.01"
                    value={value}
                    onChange={(e) => handleChange(config.key as keyof EmissionData, parseFloat(e.target.value) || 0)}
                    placeholder={`Enter ${config.unit}`}
                  />
                  <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
                    {config.unit} • {config.isDirect ? 'Direct input' : `${config.factor} kg/unit`}
                  </p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Optimization Sliders */}
      <Card>
        <CardHeader>
          <CardTitle>Optimization Parameters</CardTitle>
          <CardDescription>Adjust these parameters to see the impact on emissions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Cars - EV Share */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <Car className="h-4 w-4 text-green-600" />
                Cars: EV Share (%)
              </Label>
              <span className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 600 }}>
                {data.ev_share}%
              </span>
            </div>
            <Slider
              value={[data.ev_share]}
              onValueChange={(values) => handleChange('ev_share', values[0])}
              max={100}
              step={1}
              className="w-full"
            />
            <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
              −70% emissions for EV portion of fleet
            </p>
          </div>

          {/* Cars - KM Reduction */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <Car className="h-4 w-4 text-green-600" />
                Cars: KM Reduction (%)
              </Label>
              <span className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 600 }}>
                {data.km_reduction}%
              </span>
            </div>
            <Slider
              value={[data.km_reduction]}
              onValueChange={(values) => handleChange('km_reduction', values[0])}
              max={100}
              step={1}
              className="w-full"
            />
            <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
              Reduce total distance driven
            </p>
          </div>

          {/* Planes - Flight Activity */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <Plane className="h-4 w-4 text-orange-600" />
                Cargo Planes: Flight Activity (% of baseline)
              </Label>
              <span className="text-muted-foreground" style={{ fontSize: '14px', fontWeight: 600 }}>
                {data.plane_activity_percent}%
              </span>
            </div>
            <Slider
              value={[data.plane_activity_percent]}
              onValueChange={(values) => handleChange('plane_activity_percent', values[0])}
              max={100}
              step={1}
              className="w-full"
            />
            <p className="text-muted-foreground" style={{ fontSize: '12px' }}>
              Lower values model fewer flight hours through route consolidation
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export { categoryConfig };
