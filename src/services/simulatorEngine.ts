import { Customer, SimulatorInputs, SimulatorResults } from '../types';

export function runMarketingSimulation(
  customers: Customer[],
  inputs: SimulatorInputs
): SimulatorResults {
  const totalCustomers = customers.length;
  if (totalCustomers === 0) {
    return {
      targetCustomerCount: 0,
      reachedCustomerCount: 0,
      beforeCustomersAtRisk: 0,
      afterCustomersAtRisk: 0,
      retainedCustomersCount: 0,
      beforeRevenue: 0,
      afterRevenue: 0,
      incrementalRevenue: 0,
      campaignCost: 0,
      netProfit: 0,
      roiPct: 0,
      beforeAvgCLV: 0,
      afterAvgCLV: 0,
      clvLiftPct: 0,
      churnReductionPct: 0
    };
  }

  // Identify customers at risk (High Risk or Critical Risk)
  const atRiskCustomers = customers.filter(
    c => c.churnRisk === 'High Risk' || c.churnRisk === 'Critical Risk'
  );
  const beforeCustomersAtRisk = atRiskCustomers.length;

  // Base metrics from dataset
  const beforeRevenue = customers.reduce((sum, c) => sum + c.totalSpending, 0);
  const beforeAvgCLV = Math.round(customers.reduce((sum, c) => sum + c.clv, 0) / totalCustomers);

  // Audience reaching calculation
  const reachRatio = inputs.campaignReachPct / 100;
  const reachedCustomerCount = Math.round(totalCustomers * reachRatio);
  const reachedAtRiskCount = Math.round(beforeCustomersAtRisk * reachRatio);

  // Retention and Conversion Lift
  const retentionLiftRatio = inputs.retentionImprovementPct / 100;
  const conversionLiftRatio = inputs.conversionImprovementPct / 100;
  const discountImpactRatio = inputs.discountPct / 100;

  // Expected customers retained from the at-risk segment
  const retainedCustomersCount = Math.round(reachedAtRiskCount * retentionLiftRatio * (0.85 + (inputs.discountPct / 50) * 0.4));
  const afterCustomersAtRisk = Math.max(0, beforeCustomersAtRisk - retainedCustomersCount);

  // Incremental spending from retained customers & conversion lift
  const avgAOV = beforeRevenue / Math.max(1, customers.reduce((sum, c) => sum + c.totalOrders, 0));
  
  // 1. Revenue saved from retained customers (they make ~2-3 additional orders per year)
  const savedCustomerRevenue = retainedCustomersCount * avgAOV * 2.8 * (1 - discountImpactRatio * 0.5);

  // 2. Incremental repeat purchase orders from active reached customers driven by conversion lift & discount
  const activeReachedCount = reachedCustomerCount - reachedAtRiskCount;
  const repeatOrdersLift = activeReachedCount * conversionLiftRatio * 0.65;
  const repeatOrdersRevenue = repeatOrdersLift * avgAOV * (1 - discountImpactRatio * 0.35);

  const incrementalRevenue = Math.round(savedCustomerRevenue + repeatOrdersRevenue);
  const afterRevenue = beforeRevenue + incrementalRevenue;

  // Total campaign budget cost = (Reached customers * Cost per customer) + (Discount subsidization on incremental volume)
  const directCampaignCost = reachedCustomerCount * inputs.costPerCustomer;
  const discountSubsidyCost = Math.round(incrementalRevenue * (discountImpactRatio * 0.6));
  const campaignCost = directCampaignCost + discountSubsidyCost;

  // Net Profit & ROI
  const netProfit = incrementalRevenue - campaignCost;
  const roiPct = campaignCost > 0 ? Math.round((netProfit / campaignCost) * 100) : 0;

  // CLV Lift estimation
  const clvLiftPct = Math.round(((incrementalRevenue / beforeRevenue) * 100) * 10) / 10;
  const afterAvgCLV = Math.round(beforeAvgCLV * (1 + clvLiftPct / 100));

  const churnReductionPct = beforeCustomersAtRisk > 0 
    ? Math.round((retainedCustomersCount / beforeCustomersAtRisk) * 100)
    : 0;

  return {
    targetCustomerCount: totalCustomers,
    reachedCustomerCount,
    beforeCustomersAtRisk,
    afterCustomersAtRisk,
    retainedCustomersCount,
    beforeRevenue,
    afterRevenue,
    incrementalRevenue,
    campaignCost,
    netProfit,
    roiPct,
    beforeAvgCLV,
    afterAvgCLV,
    clvLiftPct,
    churnReductionPct
  };
}
