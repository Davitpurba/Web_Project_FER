export type Currency = "USD" | "IDR" | "SGD" | "EUR";

export type PlanType = "FIXED" | "UNLIMITED";

export type OrderStatus =
  | "PENDING"
  | "PAID"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | "REFUNDED";

export type ActivationStatus =
  | "READY"
  | "INSTALLED"
  | "ACTIVATED"
  | "SUSPENDED"
  | "EXPIRED"
  | "FAILED";

export type ProviderStatus = "ACTIVE" | "INACTIVE";

export type StockType = "PREGENERATED" | "ON_DEMAND";

export type MarkupType = "FIXED" | "PERCENTAGE";

export interface Region {
  code: string;
  name: string;
  slug?: string;
  continent: string;
  flag: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Provider {
  id: string;
  name: string;
  type: "API" | "MANUAL";
  baseUrl: string | null;
  apiKey?: string;
  status: ProviderStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface FixedQuota {
  value: number;
  unit: "MB" | "GB";
}

export interface UnlimitedPolicy {
  fupEnabled: boolean;
  fupLimit?: number;
  fupUnit?: "MB" | "GB";
  dailyReset: boolean;
  throttleSpeedKbps?: number;
}

export interface DataPlan {
  planType: PlanType;
  quota: FixedQuota | null;
  policies: UnlimitedPolicy | null;
}

export interface Pricing {
  currency: Currency;
  costPrice: number;
  sellingPrice: number;
  resellerPrice?: number;
  margin: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  regionCode: string;
  providerId: string;
  image: string;
  network: string;
  dataPlan: DataPlan;
  validityValue: number;
  validityUnit: "DAYS";
  pricing: Pricing;
  stockType: StockType;
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  orderId: string;
  method: "MIDTRANS" | "XENDIT" | "MANUAL";
  transactionId: string;
  amount: number;
  currency: Currency;
  status: PaymentStatus;
  paidAt: Date | null;
  createdAt: Date;
}

export interface ActivationUsage {
  totalUsedMb: number;
  lastSyncAt: Date | null;
}

export interface Activation {
  id: string;
  orderId: string;
  productId: string;
  providerId: string;
  iccid: string;
  imsi?: string;
  activationCode: string;
  manualCode: string;
  smdpAddress: string;
  qrCodeUrl: string;
  activationStatus: ActivationStatus;
  installedAt: Date | null;
  activatedAt: Date | null;
  expiredAt: Date;
  usage: ActivationUsage;
  createdAt: Date;
  updatedAt: Date;
}
