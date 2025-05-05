export type Coupon = {
  id: string;
  code: string;
  discount: number;
  discount_type: string;
  quantity: number | null;
  usage: number;
  active: boolean;
  starts_at: string | null;
  created_at: string;
  updated_at: string;
};
