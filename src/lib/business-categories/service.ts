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

const servicePreset: CategoryPreset = {
  sectorKey: "service_based_sbms",
  displayName: "Service-Based SMBs",
  kpis: [
    {
      key: "recurring_invoices",
      label: "Recurring Invoices",
      description: "Identify recurring billed clients and consistent revenue streams.",
    },
    {
      key: "client_retention",
      label: "Client Retention",
      description: "Track retention and reactivation patterns across client cohorts.",
    },
    {
      key: "revenue_forecasting",
      label: "Revenue Forecasting",
      description: "Forecast revenue based on recurring invoice schedules.",
    },
  ],
  dashboardWidgets: [
    { key: "recurringInvoices", title: "Recurring Invoices", dataShape: "client+frequency" },
    { key: "clientRetention", title: "Client Retention", dataShape: "cohort+retention" },
    { key: "forecast", title: "Revenue Forecast", dataShape: "period+forecast" },
  ],
  analyticsPresets: {
    metricPresets: ["invoice_recurring_score", "client_retention_rate", "recurring_forecast"],
    chartPresets: ["bar_recurring_clients", "line_retention_cohorts", "area_forecast"],
  },
  aiRecommendationTemplates: [
    {
      id: "service_recurring",
      template:
        "Recurring invoices detected ({recurringInvoices}). Recommend contract renewal reminders and upsell offers.",
    },
    {
      id: "service_forecast",
      template:
        "Based on retention and invoice cadence ({clientRetention}), recommend capacity and cashflow planning for upcoming periods.",
    },
  ],
  chartConfigs: [
    { id: "chart_recurring_invoices", type: "bar", xKey: "client", yKey: "frequency" },
    { id: "chart_client_retention", type: "line", xKey: "month", yKey: "retentionRate" },
    { id: "chart_service_forecast", type: "area", xKey: "period", yKey: "forecastRevenue" },
  ],
  businessRules: [
    {
      id: "service_recurring_rule",
      rule: "If recurring score is high but payment is overdue frequently, flag risk and recommend collection workflow.",
    },
    {
      id: "service_retention_rule",
      rule: "If churn increases in a period, propose win-back sequences and offer structured maintenance plans.",
    },
  ],
};

export default servicePreset;

