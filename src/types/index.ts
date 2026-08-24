export type CustomerSegment = 
  | 'Champions'
  | 'Loyal Customers'
  | 'Potential Loyalists'
  | 'At Risk'
  | 'Lost Customers';

export type ChurnRiskLevel = 'Low Risk' | 'Medium Risk' | 'High Risk' | 'Critical Risk';

export type CLVTier = 'Low Value' | 'Medium Value' | 'High Value' | 'VIP';

export type CampaignType =
  | 'VIP Win-Back'
  | 'Loyalty Reward Campaign'
  | 'VIP Exclusive Preview'
  | 'Win-Back Re-Activation'
  | 'Re-Engagement Campaign'
  | 'Personalized Discount Campaign'
  | 'Festive Special Offer';

export interface OrderRecord {
  orderId: string;
  date: string;
  amount: number; // in INR ₹
  category: string;
  paymentMethod: 'UPI (GPay/PhonePe)' | 'Credit/Debit Card' | 'Net Banking' | 'Cash on Delivery (COD)' | 'Paytm Wallet';
  status: 'Delivered' | 'Returned' | 'Processing';
  itemsCount: number;
}

export interface MonthlySpend {
  month: string;
  spend: number;
  orders: number;
}

export interface Customer {
  id: string;
  name: string;
  age: number;
  gender: 'Female' | 'Male' | 'Other';
  city: string;
  state: string;
  pinCode: string;
  phone: string;
  email: string;
  segment: CustomerSegment;
  totalOrders: number;
  totalSpending: number; // in INR ₹
  avgOrderValue: number; // in INR ₹
  lastPurchaseDate: string;
  daysSinceLastPurchase: number;
  purchaseFrequency: number; // orders per year
  favoriteCategory: string;
  churnProbability: number; // 0 to 1
  churnRisk: ChurnRiskLevel;
  clv: number; // in INR ₹
  clvTier: CLVTier;
  campaignPriority: number; // 0 to 100
  recommendedCampaign: CampaignType;
  suggestedOffer: string;
  recommendationReason: string;
  riskFactors: string[];
  purchaseHistory: OrderRecord[];
  monthlyActivity: MonthlySpend[];
  aiSummary: string;
  supportTicketsCount: number;
  returnRatePct: number;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'Admin' | 'Marketing Lead' | 'Data Scientist';
  createdAt: string;
}

export interface SimulatorInputs {
  discountPct: number; // 0 to 50
  campaignReachPct: number; // 1 to 100
  conversionImprovementPct: number; // 0 to 100
  retentionImprovementPct: number; // 0 to 50
  costPerCustomer: number; // ₹0 to ₹2,000
}

export interface SimulatorResults {
  targetCustomerCount: number;
  reachedCustomerCount: number;
  beforeCustomersAtRisk: number;
  afterCustomersAtRisk: number;
  retainedCustomersCount: number;
  beforeRevenue: number;
  afterRevenue: number;
  incrementalRevenue: number;
  campaignCost: number;
  netProfit: number;
  roiPct: number;
  beforeAvgCLV: number;
  afterAvgCLV: number;
  clvLiftPct: number;
  churnReductionPct: number;
}

export type ActiveTab =
  | 'overview'
  | 'customer_360'
  | 'clv'
  | 'churn'
  | 'campaign'
  | 'simulator';
