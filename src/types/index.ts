export type DealerStatus = 'active' | 'inactive' | 'pending';
export type Region = 'Miền Bắc' | 'Miền Trung' | 'Miền Nam';
export interface Dealer {
  id: string; code: string; name: string; region: Region; province: string;
  contactName: string; phone: string; email: string; address: string;
  simsSold: number; balance: number; status: DealerStatus; joinedDate: string; taxCode: string;
}
export type SimType = 'physical' | 'esim';
export type SimStatus = 'in_stock' | 'allocated' | 'activated' | 'locked';
export interface Sim {
  id: string; iccid: string; msisdn: string; type: SimType; batch: string;
  dealerId: string | null; status: SimStatus; importedDate: string; activatedDate?: string; note?: string;
}
export interface Transaction {
  id: string; code: string; dealer: string; codeDealer: string; type: string;
  quantity: number; amount: number; date: string; status: 'Hoàn thành' | 'Đang xử lý' | 'Thất bại';
}
export interface Activity { id: string; title: string; desc: string; time: string; kind: 'sim'|'dealer'|'revenue'|'system'|'alert'; user: string; }
export interface NotificationItem { id: string; title: string; desc: string; time: string; read: boolean; kind: 'warning'|'info'|'success'; }
