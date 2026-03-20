export interface InquiryRecord {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string | null;
  visit_date: string | null;
  party_size: number | null;
  message: string | null;
  status: string;
  source: string;
  ip_hash: string | null;
  metadata: Record<string, unknown>;
}

export interface SubscriberRecord {
  id: string;
  created_at: string;
  email: string;
  status: string;
  source: string;
}
