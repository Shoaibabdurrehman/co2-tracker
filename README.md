# CO2 Tracker

An interactive web dashboard for estimating a logistics company's annual carbon emissions and testing practical ways to reduce them.

Developed for an **AI competition** as a student project exploring how software and data visualisation can make an environmental problem easier to understand: where emissions come from, which sources matter most, and how much difference a change in behaviour or technology could make.

## What it does

- Estimates annual emissions for **10 sources**: cars, trucks, buses, forklifts, cargo planes, office lighting, heating, cooling, computing, and subcontractors.
- Compares a **baseline** footprint with an **optimized** scenario.
- Lets users test three reduction strategies with sliders:
  - increasing the electric-vehicle share of the car fleet,
  - reducing total car kilometres driven, and
  - reducing cargo-plane flight activity through route consolidation.
- Visualises results with summary cards, a pie chart of emissions by category, a baseline-vs-optimized bar chart, and a detailed breakdown table.
- Updates every result live as activity data changes.

## How the model works

The app uses the standard activity-based carbon-accounting approach:

```text
Emissions (kg CO2e) = Activity data x Emission factor
Emissions (tons CO2e) = Emissions (kg CO2e) / 1000
```

| Source | Activity input | Emission factor |
| --- | --- | ---: |
| Cars | km/year | 0.18 kg/km |
| Trucks | km/year | 0.90 kg/km |
| Buses | km/year | 1.10 kg/km |
| Forklifts | hours/year | 4.0 kg/hour |
| Cargo planes | hours/year | 9,000 kg/hour |
| Office lighting | kWh/year | 0.42 kg/kWh |
| Heating | kWh-th/year | 0.20 kg/kWh |
| Cooling (A/C) | kWh/year | 0.42 kg/kWh |
| Computing (IT) | kWh/year | 0.42 kg/kWh |
| Subcontractors | tons/year | Entered directly |

For the optimized car scenario, the electric portion of the fleet is modelled as producing 70% less emissions, and the kilometre-reduction slider then scales the remaining distance.

## Key insight from the sample data

The dashboard loads with sample company data. In that scenario, the baseline footprint is about **1,621 tons CO2e/year**, and cargo planes account for roughly **83%** of the total. That makes the main lesson immediately visible: improving the car fleet helps, but it barely moves the company-wide total unless the largest source — aviation — is addressed.

## Tech stack

- **React** and **TypeScript** for the interface and emissions model
- **Vite** for development and builds
- **Recharts** for data visualisation
- **shadcn/ui** and **Radix UI** for interface components
- **Lucide** for icons
- **Tailwind CSS** utility styling

## Project structure

```text
src/
  App.tsx                         Dashboard layout and sample data
  components/
    EmissionsCalculator.tsx       Baseline and optimized emissions model
    EmissionsForm.tsx             Activity inputs and optimization sliders
    EmissionsSummary.tsx          Headline result cards
    EmissionsChart.tsx            Pie and bar charts
    EmissionsTable.tsx            Detailed category breakdown
    ui/                           Reusable interface components
```

## Running locally

Install the project dependencies with your package manager, start the Vite development server, and open the local address it prints. A production build can be created with the project's build script.

## Limitations and next steps

This is a prototype for learning and scenario exploration, not an audited carbon-accounting tool.

- Emission factors are illustrative and hard-coded; a production version should cite recognised sources and allow region-specific factors.
- Data is not saved between sessions yet.
- There is no user account, database, or connection to real fleet and energy data.
- Emissions are not yet grouped into Scope 1, Scope 2, and Scope 3.
- Future versions could add renewable-electricity scenarios, truck electrification, saved reports, CSV import/export, and a deployed live demo.

## Author

Created by **Shoaib** ([@Shoaibabdurrehman](https://github.com/Shoaibabdurrehman)), a Grade 12 student interested in technology, data, and sustainability.

## License

This project is available under the [MIT License](LICENSE). Interface components from shadcn/ui are used under the MIT license; see `src/Attributions.md`.
