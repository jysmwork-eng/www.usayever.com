export enum ShipmentStatus {
  PENDING = "待处理",
  IN_TRANSIT = "运输中",
  CUSTOMS_CLEARING = "清关中",
  COMPLETED = "已完成",
  REJECTED = "已拒绝",
}

export enum TaxRefundStatus {
  NOT_APPLIED = "未申请",
  PROCESSING = "处理中",
  APPROVED = "已批准",
  REFUNDED = "已退款",
  DENIED = "已驳回",
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  originCountry: string;
  destinationCountry: string;
  value: number;
  currency: string;
  status: ShipmentStatus;
  taxAmount: number;
  refundAmount: number;
  refundStatus: TaxRefundStatus;
  orderDate: string;
  returnReason: string;
}

export interface TaxMetric {
  month: string;
  totalTax: number;
  refundedTax: number;
}
