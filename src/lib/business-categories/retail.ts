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

const retailPreset: CategoryPreset = {
  sectorKey: "retail_stores",
  displayName: "Retail Stores (Electronics & Clothing)",
  kpis: [
    {
      key: "dead_inventory_detection",
      label: "Dead Inventory Detection",
      description: "Identify items with declining sell-through and high holding cost risk.",
    },
    {
      key: "fast_moving_products",
      label: "Fast-Moving Products",
      description: "Surface products with strong demand momentum to prioritize replenishment.",
    },
    {
      key: "brand_wise_performance",
      label: "Brand-wise Performance",
      description: "Compare brand revenue and margins to optimize procurement.",
    },
  ],
  dashboardWidgets: [
    { key: "deadInventory", title: "Dead Inventory", dataShape: "product+risk" },
    { key: "fastMoving", title: "Fast-Moving Products", dataShape: "product+velocity" },
    { key: "brandPerformance", title: "Brand Performance", dataShape: "brand+revenue" },
  ],
  analyticsPresets: {
    metricPresets: ["inventory_age", "sell_through_rate", "product_velocity", "brand_revenue"],
    chartPresets: ["bar_dead_inventory", "rank_fast_movers", "stacked_brand_performance"],
  },
  aiRecommendationTemplates: [
    {
      id: "retail_inventory_cleanup",
      template:
        "Your dead inventory risk suggests action. Recommend markdown schedules and targeted promotions for items at risk ({deadInventory}).",
    },
    {
      id: "retail_replenishment",
      template:
        "Based on fast-moving products ({fastMoving}), propose reorder quantities and lead-time buffer strategies.",
    },
  ],
  chartConfigs: [
    { id: "chart_dead_inventory", type: "bar", xKey: "product", yKey: "riskScore" },
    { id: "chart_fast_moving", type: "bar", xKey: "product", yKey: "velocity" },
    { id: "chart_brand_performance", type: "stackedBar", xKey: "brand", yKey: "revenue" },
  ],
  businessRules: [
    {
      id: "retail_dead_inventory_rule",
      rule: "If sell-through drops below threshold while inventory age rises, flag dead inventory.",
    },
    {
      id: "retail_fast_movers_rule",
      rule: "If velocity exceeds baseline, recommend reorder and check stock-out risk.",
    },
  ],
};

export default retailPreset;

