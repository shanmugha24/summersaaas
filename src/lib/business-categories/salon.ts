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

const salonPreset: CategoryPreset = {
  sectorKey: "salons_wellness",
  displayName: "Salons & Wellness Businesses",
  kpis: [
    {
      key: "repeat_customers",
      label: "Repeat Customers",
      description: "Measure retention and repeat frequency to assess loyalty.",
    },
    {
      key: "service_popularity",
      label: "Service Popularity",
      description: "Track most requested services and trend changes over time.",
    },
    {
      key: "staff_performance",
      label: "Staff Performance",
      description: "Compare conversion, repeat bookings, and average ticket.",
    },
  ],
  dashboardWidgets: [
    { key: "repeatCustomers", title: "Repeat Customers", dataShape: "segment+retention" },
    { key: "servicePopularity", title: "Service Popularity", dataShape: "service+count" },
    { key: "staffPerformance", title: "Staff Performance", dataShape: "staff+score" },
  ],
  analyticsPresets: {
    metricPresets: ["customer_repeat_rate", "service_booking_count", "staff_ticket_score"],
    chartPresets: ["bar_service_popularity", "line_repeat_rate", "radar_staff_performance"],
  },
  aiRecommendationTemplates: [
    {
      id: "salon_repeat",
      template:
        "Repeat customers trend ({repeatCustomers}). Recommend membership offers or rebooking nudges aligned to churn-risk segments.",
    },
    {
      id: "salon_services",
      template:
        "Service popularity indicates demand ({servicePopularity}). Suggest bundle offerings and staffing alignment.",
    },
  ],
  chartConfigs: [
    { id: "chart_repeat", type: "line", xKey: "month", yKey: "repeatRate" },
    { id: "chart_service_popularity", type: "bar", xKey: "service", yKey: "bookings" },
    { id: "chart_staff_performance", type: "radar", xKey: "staff", yKey: "score" },
  ],
  businessRules: [
    {
      id: "salon_churn_rule",
      rule: "If repeat rate drops for 2+ consecutive periods, trigger rebooking campaigns and discount tests.",
    },
  ],
};

export default salonPreset;

