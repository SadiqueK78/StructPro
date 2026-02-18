export type ProductType = "Autocallable Note" | "Accumulator" | "Fixed-Coupon Note (FCN)" | "Dual Currency Investment";
export type UnderlyingAsset = "Reliance Industries (RELIANCE)" | "HDFC Bank (HDFCBANK)" | "Infosys (INFY)" | "Nifty 50 Index";
export type Tenor = "6 months" | "1 year" | "2 years" | "3 years";

export interface ProductConfig {
  id: string;
  timestamp: number;
  productType: ProductType;
  underlyingAsset: UnderlyingAsset;
  tenor: Tenor;
  barrierKI: number;
  couponRate: number;
  notionalAmount: number;
}

export interface PayoffScenario {
  name: string;
  payout: number;
  return: number;
  status: 'favorable' | 'unfavorable' | 'neutral';
}

export interface CalculationResult {
  estimatedPayout: number;
  totalReturn: number;
  scenarios: PayoffScenario[];
  riskIndicators: {
    capitalProtection: string;
    participationRate: string;
    barrierLevel: string;
  };
}
