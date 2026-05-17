export type CategoryPreset = {
  sectorKey: string;
  displayName: string;
  kpis: { key: string; label: string; description: string }[];
  dashboardWidgets: { key: string; title: string; dataShape: string }[];
  analyticsPresets: {
    metricPresets: string[];
    chartPresets: string[];
  };
  aiRecommendationTemplates: { id: string; template: string }[];
  chartConfigs: { id: string; type: string; xKey: string; yKey: string }[];
  businessRules: { id: string; rule: string }[];
};

const pharmacyPreset: CategoryPreset = {
  sectorKey: "pharmacies_medical_stores",
  displayName: "Pharmacies & Medical Stores",
  kpis: [
    {
      key: "expiry_risk_inventory",
      label: "Expiry-Risk Inventory",
      description: "Identify medicines approaching expiry with high holding risk.",
    },
    {
      key: "recurring_medicine_demand",
      label: "Recurring Medicine Demand",
      description: "Predict reorder needs based on recurring purchases.",
    },
  ],
  dashboardWidgets: [
    { key: "expiryRisk", title: "Expiry Risk", dataShape: "medicine+daysToExpiry" },
    { key: "recurringDemand", title: "Recurring Demand", dataShape: "medicine+reorderSignal" },
  ],
  analyticsPresets: {
    metricPresets: ["days_to_expiry", "demand_recency_frequency", "reorder_interval"],
    chartPresets: ["bar_expiry_risk", "line_reorder_signal"],
  },
  aiRecommendationTemplates: [
    {
      id: "pharmacy_expiry",
      template:
        "Expiry risk detected ({expiryRisk}). Recommend discounting / redistribution actions and reorder timing to minimize wastage.",
    },
    {
      id: "pharmacy_recurring",
      template:
        "Recurring demand pattern ({recurringDemand}) suggests reorder schedules. Recommend safe lead-time buffers.",
    },
  ],
  chartConfigs: [
    { id: "chart_expiry_risk", type: "bar", xKey: "medicine", yKey: "daysToExpiry" },
    { id: "chart_recurring_demand", type: "line", xKey: "intervalDays", yKey: "demandScore" },
  ],
  businessRules: [
    {
      id: "pharmacy_expiry_rule",
      rule: "If daysToExpiry < configurable threshold and demand is low, prioritize markdown and alternative sourcing.",
    },
  ],
};

export default pharmacyPreset;

