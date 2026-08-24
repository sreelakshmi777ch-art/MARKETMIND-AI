import { Customer, CustomerSegment, ChurnRiskLevel, CLVTier, CampaignType, OrderRecord, MonthlySpend } from '../types';

// Realistic Indian first and last names
const FIRST_NAMES_FEMALE = [
  'Priya', 'Sneha', 'Ananya', 'Deepika', 'Pooja', 'Neha', 'Kavita', 'Meera',
  'Tanvi', 'Ritu', 'Manpreet', 'Divya', 'Shreya', 'Aishwarya', 'Swati', 'Aditi',
  'Radhika', 'Isha', 'Bhavna', 'Sunita', 'Nandini', 'Pallavi', 'Sangeeta', 'Gayatri'
];

const FIRST_NAMES_MALE = [
  'Rajesh', 'Aarav', 'Vikram', 'Rohan', 'Karthik', 'Aditya', 'Amitav', 'Harish',
  'Suresh', 'Manish', 'Nikhil', 'Arjun', 'Siddharth', 'Varun', 'Pranav', 'Abhishek',
  'Gaurav', 'Alok', 'Deepak', 'Sanjay', 'Rahul', 'Vivek', 'Sachin', 'Manoj'
];

const LAST_NAMES = [
  'Sharma', 'Patel', 'Reddy', 'Mehta', 'Iyer', 'Singh', 'Nair', 'Deshmukh',
  'Verma', 'Raman', 'Gupta', 'Joshi', 'Pillai', 'Roy', 'Nambiar', 'Kumar',
  'Kulkarni', 'Menon', 'Sen', 'Kaur', 'Chopra', 'Bhatt', 'Rao', 'Banerjee',
  'Choudhury', 'Aggarwal', 'Mishra', 'Pandey', 'Saxena', 'Mukherjee'
];

export interface CityInfo {
  city: string;
  state: string;
  pinPrefix: string;
}

export const INDIAN_CITIES: CityInfo[] = [
  { city: 'Bengaluru', state: 'Karnataka', pinPrefix: '5600' },
  { city: 'Mumbai', state: 'Maharashtra', pinPrefix: '4000' },
  { city: 'Delhi', state: 'Delhi NCR', pinPrefix: '1100' },
  { city: 'Hyderabad', state: 'Telangana', pinPrefix: '5000' },
  { city: 'Pune', state: 'Maharashtra', pinPrefix: '4110' },
  { city: 'Chennai', state: 'Tamil Nadu', pinPrefix: '6000' },
  { city: 'Vijayawada', state: 'Andhra Pradesh', pinPrefix: '5200' },
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', pinPrefix: '5300' },
  { city: 'Kolkata', state: 'West Bengal', pinPrefix: '7000' },
  { city: 'Ahmedabad', state: 'Gujarat', pinPrefix: '3800' },
  { city: 'Jaipur', state: 'Rajasthan', pinPrefix: '3020' },
  { city: 'Kochi', state: 'Kerala', pinPrefix: '6820' },
  { city: 'Coimbatore', state: 'Tamil Nadu', pinPrefix: '6410' },
  { city: 'Lucknow', state: 'Uttar Pradesh', pinPrefix: '2260' },
  { city: 'Indore', state: 'Madhya Pradesh', pinPrefix: '4520' }
];

export const CATEGORIES = [
  'Ethnic & Festive Wear',
  'Smartphones & Gadgets',
  'Ayurvedic & Beauty Care',
  'Gourmet & Daily Grocery',
  'Home Decor & Kitchenware',
  'Health & Fitness Supplements'
];

const PAYMENT_METHODS: OrderRecord['paymentMethod'][] = [
  'UPI (GPay/PhonePe)',
  'UPI (GPay/PhonePe)',
  'Credit/Debit Card',
  'Net Banking',
  'Cash on Delivery (COD)',
  'Paytm Wallet'
];

// Helper to seed pseudorandom numbers
function createSeededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Generate an individual customer record with consistent behavioral metrics
export function generateCustomer(index: number, random: () => number): Customer {
  const isFemale = random() > 0.48;
  const firstName = isFemale 
    ? FIRST_NAMES_FEMALE[Math.floor(random() * FIRST_NAMES_FEMALE.length)]
    : FIRST_NAMES_MALE[Math.floor(random() * FIRST_NAMES_MALE.length)];
  const lastName = LAST_NAMES[Math.floor(random() * LAST_NAMES.length)];
  const name = `${firstName} ${lastName}`;
  const id = `IND${(10001 + index).toString()}`;
  
  const cityInfo = INDIAN_CITIES[Math.floor(random() * INDIAN_CITIES.length)];
  const pinSuffix = Math.floor(10 + random() * 89).toString();
  const pinCode = `${cityInfo.pinPrefix}${pinSuffix}`;
  const phone = `+91 98${Math.floor(10000000 + random() * 89999999)}`;
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${Math.floor(10 + random() * 89)}@gmail.com`;
  const age = Math.floor(21 + random() * 45);

  // Preferred category
  const favoriteCategory = CATEGORIES[Math.floor(random() * CATEGORIES.length)];

  // Customer archetype/segment tendency (0 to 1)
  const customerTypeScore = random();
  
  let totalOrders: number;
  let avgOrderValue: number;
  let daysSinceLastPurchase: number;
  let supportTicketsCount = Math.floor(random() * 3);
  let returnRatePct = Math.round((random() * 12) * 10) / 10;

  // Segment generation logic
  if (customerTypeScore > 0.82) {
    // Champions / VIPs
    totalOrders = Math.floor(14 + random() * 22);
    avgOrderValue = Math.round(2400 + random() * 5800);
    daysSinceLastPurchase = Math.floor(2 + random() * 25);
  } else if (customerTypeScore > 0.58) {
    // Loyal Customers
    totalOrders = Math.floor(7 + random() * 10);
    avgOrderValue = Math.round(1800 + random() * 3200);
    daysSinceLastPurchase = Math.floor(10 + random() * 42);
  } else if (customerTypeScore > 0.38) {
    // Potential Loyalists
    totalOrders = Math.floor(4 + random() * 5);
    avgOrderValue = Math.round(1200 + random() * 2200);
    daysSinceLastPurchase = Math.floor(20 + random() * 60);
  } else if (customerTypeScore > 0.16) {
    // At Risk
    totalOrders = Math.floor(3 + random() * 6);
    avgOrderValue = Math.round(1500 + random() * 3500);
    daysSinceLastPurchase = Math.floor(65 + random() * 110);
    returnRatePct = Math.round((6 + random() * 18) * 10) / 10;
    supportTicketsCount = Math.floor(1 + random() * 4);
  } else {
    // Lost Customers
    totalOrders = Math.floor(1 + random() * 3);
    avgOrderValue = Math.round(800 + random() * 1800);
    daysSinceLastPurchase = Math.floor(125 + random() * 180);
    returnRatePct = Math.round((10 + random() * 25) * 10) / 10;
    supportTicketsCount = Math.floor(random() * 5);
  }

  const totalSpending = totalOrders * avgOrderValue;
  const purchaseFrequency = Math.round((totalOrders / 1.5) * 10) / 10; // Annual order frequency

  // Compute RFM Segment
  let segment: CustomerSegment;
  if (daysSinceLastPurchase <= 35 && totalOrders >= 12 && totalSpending >= 35000) {
    segment = 'Champions';
  } else if (daysSinceLastPurchase <= 50 && totalOrders >= 6) {
    segment = 'Loyal Customers';
  } else if (daysSinceLastPurchase <= 60 && totalOrders >= 3) {
    segment = 'Potential Loyalists';
  } else if (daysSinceLastPurchase > 60 && totalOrders >= 3) {
    segment = 'At Risk';
  } else {
    segment = 'Lost Customers';
  }

  // Calculate CLV with transparent mathematical formula
  // Expected Customer Lifespan: typically 2.5 to 4.5 years based on loyalty & retention factor
  const retentionFactor = Math.max(0.35, Math.min(0.95, 1 - (daysSinceLastPurchase / 220) * 0.5));
  const expectedLifespanYears = segment === 'Champions' ? 4.2 : segment === 'Loyal Customers' ? 3.5 : segment === 'Potential Loyalists' ? 2.8 : segment === 'At Risk' ? 2.0 : 1.2;
  
  // CLV = Average Order Value × Purchase Frequency × Expected Lifespan × Retention Factor
  const calculatedCLV = Math.round(avgOrderValue * purchaseFrequency * expectedLifespanYears * retentionFactor);
  const clv = Math.max(totalSpending, calculatedCLV);

  // CLV Tier
  let clvTier: CLVTier;
  if (clv >= 75000) {
    clvTier = 'VIP';
  } else if (clv >= 30000) {
    clvTier = 'High Value';
  } else if (clv >= 10000) {
    clvTier = 'Medium Value';
  } else {
    clvTier = 'Low Value';
  }

  // Calculate ML Churn Signal (Calibrated Logistic probability)
  // Features: recency, order frequency drop, return rate, support tickets
  const recencyWeight = (daysSinceLastPurchase / 180) * 0.48;
  const frequencyDeficit = Math.max(0, 1 - (totalOrders / 15)) * 0.22;
  const returnDeficit = (returnRatePct / 30) * 0.15;
  const ticketDeficit = (supportTicketsCount / 4) * 0.15;

  let rawChurnScore = recencyWeight + frequencyDeficit + returnDeficit + ticketDeficit + (random() * 0.08 - 0.04);
  rawChurnScore = Math.max(0.04, Math.min(0.98, rawChurnScore));
  const churnProbability = Math.round(rawChurnScore * 100) / 100;

  // Churn Risk Level
  let churnRisk: ChurnRiskLevel;
  if (churnProbability <= 0.30) {
    churnRisk = 'Low Risk';
  } else if (churnProbability <= 0.60) {
    churnRisk = 'Medium Risk';
  } else if (churnProbability <= 0.80) {
    churnRisk = 'High Risk';
  } else {
    churnRisk = 'Critical Risk';
  }

  // Explainable behavioral risk factors
  const riskFactors: string[] = [];
  if (daysSinceLastPurchase > 60) {
    riskFactors.push(`${daysSinceLastPurchase} days elapsed since last completed purchase`);
  }
  if (daysSinceLastPurchase > 90) {
    riskFactors.push(`Order cadence slowed by ${Math.min(85, Math.round((daysSinceLastPurchase / 150) * 100))}% over last 2 quarters`);
  }
  if (returnRatePct > 12) {
    riskFactors.push(`High return rate observed (${returnRatePct}% of recent orders)`);
  }
  if (supportTicketsCount >= 2) {
    riskFactors.push(`${supportTicketsCount} unresolved or recent customer grievance tickets`);
  }
  if (avgOrderValue < 1500 && totalOrders > 4) {
    riskFactors.push(`Average order basket size decreased compared to customer baseline`);
  }
  if (riskFactors.length === 0) {
    riskFactors.push('Healthy continuous order velocity', 'Strong brand engagement and low returns');
  }

  // Dynamic Campaign Recommendation & Suggested Offer
  let recommendedCampaign: CampaignType;
  let suggestedOffer: string;
  let recommendationReason: string;
  let campaignPriority = 50;

  if (clvTier === 'VIP' && churnRisk !== 'Low Risk') {
    recommendedCampaign = 'VIP Win-Back';
    suggestedOffer = '₹750 Instant UPI Cashback + Personal Dedicated Relationship Manager';
    recommendationReason = `High lifetime value customer (₹${clv.toLocaleString('en-IN')}) displaying an elevated churn risk (${Math.round(churnProbability * 100)}%). A tailored high-touch VIP retention package will protect high revenue margin.`;
    campaignPriority = Math.round(88 + random() * 11);
  } else if (clvTier === 'VIP' || segment === 'Champions') {
    recommendedCampaign = 'VIP Exclusive Preview';
    suggestedOffer = 'Early access to Festive Collection + Exclusive 20% Privilege Club Pass';
    recommendationReason = `Champion customer with exceptional loyalty and order frequency. Nurture brand advocacy with premium exclusive previews and tiered perks.`;
    campaignPriority = Math.round(80 + random() * 15);
  } else if (churnRisk === 'Critical Risk' || churnRisk === 'High Risk') {
    recommendedCampaign = 'Win-Back Re-Activation';
    suggestedOffer = `Flat 25% Off (Code: NAMASTE25) + Free Priority Express Delivery`;
    recommendationReason = `Customer has been inactive for ${daysSinceLastPurchase} days. A high-urgency personalized price incentive is required to reactivate dormant purchasing habit.`;
    campaignPriority = Math.round(75 + random() * 20);
  } else if (segment === 'Loyal Customers') {
    recommendedCampaign = 'Loyalty Reward Campaign';
    suggestedOffer = '500 Extra MarketMind Loyalty Points on next purchase above ₹1,499';
    recommendationReason = `Frequent shopper in ${favoriteCategory} with consistent order rhythm. Milestone points incentivize higher basket sizes.`;
    campaignPriority = Math.round(65 + random() * 20);
  } else if (segment === 'Potential Loyalists') {
    recommendedCampaign = 'Personalized Discount Campaign';
    suggestedOffer = `15% Discount on ${favoriteCategory} + Free Gift with purchase`;
    recommendationReason = `Customer has completed ${totalOrders} orders. Category-focused incentives will convert them into a repeat core buyer.`;
    campaignPriority = Math.round(60 + random() * 20);
  } else {
    recommendedCampaign = 'Re-Engagement Campaign';
    suggestedOffer = 'Flat ₹300 Discount Voucher valid for 7 days';
    recommendationReason = `Low-engagement profile. Re-introduce catalog with popular trending items in ${cityInfo.city}.`;
    campaignPriority = Math.round(45 + random() * 25);
  }

  // Calculate Last Purchase Date (based on daysSinceLastPurchase from current date)
  const now = new Date('2026-08-24T00:00:00');
  const lastDate = new Date(now.getTime() - daysSinceLastPurchase * 24 * 60 * 60 * 1000);
  const lastPurchaseDate = lastDate.toISOString().split('T')[0];

  // Generate Purchase History & Monthly Spend
  const purchaseHistory: OrderRecord[] = [];
  const monthlyActivity: MonthlySpend[] = [
    { month: 'Jan', spend: 0, orders: 0 },
    { month: 'Feb', spend: 0, orders: 0 },
    { month: 'Mar', spend: 0, orders: 0 },
    { month: 'Apr', spend: 0, orders: 0 },
    { month: 'May', spend: 0, orders: 0 },
    { month: 'Jun', spend: 0, orders: 0 },
    { month: 'Jul', spend: 0, orders: 0 },
    { month: 'Aug', spend: 0, orders: 0 },
  ];

  for (let o = 0; o < Math.min(totalOrders, 10); o++) {
    const daysAgo = Math.floor(daysSinceLastPurchase + o * (280 / Math.max(1, totalOrders)));
    const orderDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
    const amount = Math.round(avgOrderValue * (0.7 + random() * 0.6));
    const isMainCat = random() > 0.35;
    const cat = isMainCat ? favoriteCategory : CATEGORIES[Math.floor(random() * CATEGORIES.length)];
    const pay = PAYMENT_METHODS[Math.floor(random() * PAYMENT_METHODS.length)];
    
    purchaseHistory.push({
      orderId: `ORD-IN-${100000 + index * 10 + o}`,
      date: orderDate.toISOString().split('T')[0],
      amount,
      category: cat,
      paymentMethod: pay,
      status: random() > 0.08 ? 'Delivered' : 'Returned',
      itemsCount: Math.floor(1 + random() * 4)
    });

    // Bucket into monthly activity
    const mIndex = (orderDate.getMonth() + 12) % 12;
    if (mIndex >= 0 && mIndex < 8) {
      monthlyActivity[mIndex].spend += amount;
      monthlyActivity[mIndex].orders += 1;
    }
  }

  // Dynamic AI Intelligence Summary based on actual Indian customer profile data
  const pronoun = isFemale ? 'She' : 'He';
  const possessive = isFemale ? 'Her' : 'His';
  const riskPhrase = churnRisk === 'Critical Risk' || churnRisk === 'High Risk'
    ? `${possessive} recent purchasing frequency has dropped significantly (${daysSinceLastPurchase} days dormant), signalling an elevated churn risk (${Math.round(churnProbability * 100)}%).`
    : `${pronoun} maintains an active buying cadence with strong affinity toward ${favoriteCategory}.`;
  
  const aiSummary = `${name} is a ${clvTier} customer from ${cityInfo.city}, ${cityInfo.state} with ${totalOrders} lifetime orders totaling ₹${totalSpending.toLocaleString('en-IN')}. ${riskPhrase} Recommended strategy: Deploy the '${recommendedCampaign}' featuring ${suggestedOffer} to maximize long-term customer equity.`;

  return {
    id,
    name,
    age,
    gender: isFemale ? 'Female' : 'Male',
    city: cityInfo.city,
    state: cityInfo.state,
    pinCode,
    phone,
    email,
    segment,
    totalOrders,
    totalSpending,
    avgOrderValue,
    lastPurchaseDate,
    daysSinceLastPurchase,
    purchaseFrequency,
    favoriteCategory,
    churnProbability,
    churnRisk,
    clv,
    clvTier,
    campaignPriority,
    recommendedCampaign,
    suggestedOffer,
    recommendationReason,
    riskFactors,
    purchaseHistory,
    monthlyActivity,
    aiSummary,
    supportTicketsCount,
    returnRatePct
  };
}

// Generate the full Indian Dataset (5,000 customers)
export function generateIndianDataset(count: number = 5000): Customer[] {
  const random = createSeededRandom(42891);
  const customers: Customer[] = [];
  for (let i = 0; i < count; i++) {
    customers.push(generateCustomer(i, random));
  }
  return customers;
}

// Parse CSV text into Customer records
export function parseCSVDataset(csvContent: string): Customer[] {
  const lines = csvContent.trim().split('\n');
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const random = createSeededRandom(9999);
  const customers: Customer[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.trim().replace(/^["']|["']$/g, ''));
    if (cols.length < 3) continue;

    // Use row data with defaults
    const id = cols[headers.indexOf('id')] || cols[headers.indexOf('customer_id')] || `IND${10000 + i}`;
    const name = cols[headers.indexOf('name')] || cols[headers.indexOf('customer_name')] || `Customer ${i}`;
    const city = cols[headers.indexOf('city')] || 'Bengaluru';
    const state = cols[headers.indexOf('state')] || 'Karnataka';
    const orders = parseInt(cols[headers.indexOf('total_orders')] || cols[headers.indexOf('orders')] || '4', 10);
    const spending = parseFloat(cols[headers.indexOf('total_spending')] || cols[headers.indexOf('spending')] || '12500');
    
    // Generate a hydrated customer
    const baseCust = generateCustomer(i, random);
    customers.push({
      ...baseCust,
      id,
      name,
      city,
      state,
      totalOrders: Math.max(1, isNaN(orders) ? baseCust.totalOrders : orders),
      totalSpending: Math.max(500, isNaN(spending) ? baseCust.totalSpending : spending),
      avgOrderValue: Math.round(spending / Math.max(1, orders))
    });
  }

  return customers;
}

// Export active customers dataset to downloadable CSV format
export function exportToCSV(customers: Customer[]): string {
  const headers = [
    'Customer_ID',
    'Customer_Name',
    'Age',
    'Gender',
    'City',
    'State',
    'PIN_Code',
    'Email',
    'Phone',
    'Favorite_Category',
    'Total_Orders',
    'Total_Spending_INR',
    'Avg_Order_Value_INR',
    'Days_Since_Last_Purchase',
    'RFM_Segment',
    'CLV_INR',
    'CLV_Tier',
    'Churn_Probability',
    'Churn_Risk_Level',
    'Campaign_Priority',
    'Recommended_Campaign',
    'Suggested_Offer'
  ];

  const rows = customers.map(c => [
    c.id,
    `"${c.name}"`,
    c.age,
    c.gender,
    `"${c.city}"`,
    `"${c.state}"`,
    c.pinCode,
    c.email,
    c.phone,
    `"${c.favoriteCategory}"`,
    c.totalOrders,
    c.totalSpending,
    c.avgOrderValue,
    c.daysSinceLastPurchase,
    c.segment,
    c.clv,
    c.clvTier,
    c.churnProbability,
    c.churnRisk,
    c.campaignPriority,
    `"${c.recommendedCampaign}"`,
    `"${c.suggestedOffer}"`
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
