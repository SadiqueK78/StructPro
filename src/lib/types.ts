export type ProductType = "Autocallable Note" | "Accumulator" | "Fixed-Coupon Note (FCN)" | "Dual Currency Investment";
export type UnderlyingAsset = "Apple (AAPL)" | "Tencent (0700.HK)" | "Alibaba (BABA)" | "S&P 500 Index";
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
