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

const restaurantPreset: CategoryPreset = {
  sectorKey: "restaurants_cafes",
  displayName: "Restaurants & Cafes",
  kpis: [
    {
      key: "peak_dining_hours",
      label: "Peak Dining Hours",
      description: "Identify the hours with the highest order throughput to optimize staffing and promotions.",
    },
    {
      key: "top_selling_dishes",
      label: "Top-Selling Dishes",
      description: "Show top dishes by revenue and repeat rate.",
    },
    {
      key: "revisit_patterns",
      label: "Customer Revisit Patterns",
      description: "Track revisit frequency and time-to-revisit.",
    },
  ],
  dashboardWidgets: [
    { key: "peakHours", title: "Peak Dining Hours", dataShape: "hours+revenue" },
    { key: "topDishes", title: "Top-Selling Dishes", dataShape: "dish+revenue" },
    { key: "revisit", title: "Revisit Patterns", dataShape: "segment+retention" },
  ],
  analyticsPresets: {
    metricPresets: ["revenue_by_hour", "dish_revenue", "revisit_interval"],
    chartPresets: ["bar_peak_hours", "pie_top_dishes", "line_revisit"],
  },
  aiRecommendationTemplates: [
    {
      id: "restaurant_staffing",
      template:
        "Based on peak hours ({peakHours}), recommend staffing adjustments and targeted offers for off-peak times.",
    },
    {
      id: "restaurant_menu_optim",
      template:
        "Your top dishes ({topDishes}) show strong performance. Suggest menu bundling and upsell prompts aligned to revisit patterns ({revisit}).",
    },
  ],
  chartConfigs: [
    { id: "chart_peak_hours", type: "bar", xKey: "hour", yKey: "revenue" },
    { id: "chart_top_dishes", type: "pie", xKey: "dish", yKey: "revenue" },
    { id: "chart_revisit", type: "line", xKey: "intervalDays", yKey: "revisitRate" },
  ],
  businessRules: [
    {
      id: "restaurant_staff_rule",
      rule: "If peak hours revenue exceeds 1.5× median, propose staffing/discount adjustments.",
    },
    {
      id: "restaurant_menu_rule",
      rule: "If a dish has high revenue but low revisit rate, recommend bundle reformulation or pricing experiments.",
    },
  ],
};

export default restaurantPreset;

