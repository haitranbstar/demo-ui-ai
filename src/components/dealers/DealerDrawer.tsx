import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Pencil, Ban, CheckCircle2, Phone, Mail, MapPin, Building2, CalendarDays } from 'lucide-react';
import type { Dealer } from '@/types';
import { StatusBadge, dealerStatusLabel } from '@/components/shared/ui';
import { fmtNum, fmtVND, fmtDate, initials } from '@/lib/format';
import { SIMS } from '@/data/mock';

export default function DealerDrawer({dealer,onClose,onEdit,onToggle}:{dealer:Dealer|null;onClose:()=>void;onEdit:(d:Dealer)=>void;onToggle:(d:Dealer)=>void}){
  const sims = dealer? SIMS.filter(s=>s.dealerId===dealer.id):[];
  const Row=({icon:Icon,label,value}:{icon:any;label:string;value:string})=>(<div className="flex gap-3 py-2.5 border-b border-slate-50"><Icon className="w-4 h-4 text-slate-400 mt-0.5 shrink-0"/><div><p className="text-[11px] text-slate-400">{label}</p><p className="text-[13px] font-medium text-slate-800 tabular-nums">{value}</p></div></div>);
  return <Sheet open={!!dealer} onOpenChange={o=>!o&&onClose()}><SheetContent side="right" className="w-full sm:max-w-[420px] overflow-y-auto p-0">
    {dealer&&<>
    <SheetHeader className="px-5 pt-5 pb-4 border-b border-slate-100 text-left">
      <div className="flex items-center gap-3 pr-6"><Avatar className="w-11 h-11"><AvatarFallback className="bg-[#FFF1E8] text-[#E64A12] font-bold text-[13px]">{initials(dealer.contactName)}</AvatarFallback></Avatar>
      <div className="min-w-0"><SheetTitle className="text-[15px] leading-5 truncate">{dealer.name}</SheetTitle><p className="text-[12px] text-slate-500 tabular-nums">{dealer.code} · {dealer.region}</p></div></div>
      <div className="mt-3"><StatusBadge status={dealer.status} label={dealerStatusLabel[dealer.status]}/></div>
    </SheetHeader>
    <div className="px-5 py-4">
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="rounded-lg bg-slate-50 p-3 text-center"><p className="text-[15px] font-semibold tabular-nums">{fmtNum(dealer.simsSold)}</p><p className="text-[11px] text-slate-500 mt-0.5">SIM đã bán</p></div>
        <div className="rounded-lg bg-slate-50 p-3 text-center"><p className="text-[13px] font-semibold tabular-nums pt-0.5">{fmtVND(dealer.balance)}</p><p className="text-[11px] text-slate-500 mt-0.5">Số dư ví</p></div>
        <div className="rounded-lg bg-slate-50 p-3 text-center"><p className="text-[15px] font-semibold tabular-nums">{sims.length}</p><p className="text-[11px] text-slate-500 mt-0.5">SIM đang giữ</p></div>
      </div>
      <p className="text-[12px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Thông tin liên hệ</p>
      <Row icon={Building2} label="Người liên hệ" value={dealer.contactName}/>
      <Row icon={Phone} label="Số điện thoại" value={dealer.phone}/>
      <Row icon={Mail} label="Email" value={dealer.email||'—'}/>
      <Row icon={MapPin} label="Địa chỉ" value={dealer.address}/>
      <Row icon={CalendarDays} label="Ngày tham gia mạng lưới" value={fmtDate(dealer.joinedDate)}/>
      <Row icon={Building2} label="Mã số thuế" value={dealer.taxCode}/>
      <p className="text-[12px] font-semibold text-slate-500 uppercase tracking-wide mt-5 mb-2">SIM gần đây tại đại lý</p>
      {sims.length===0?<p className="text-[13px] text-slate-400 py-2">Chưa có SIM nào được phân bổ trong mẫu dữ liệu này.</p>:<div className="space-y-2">{sims.slice(0,5).map(s=><div key={s.id} className="flex justify-between text-[12px] border border-slate-100 rounded-md px-3 py-2"><span className="tabular-nums font-medium">{s.msisdn}</span><span className="text-slate-400">{s.type==='esim'?'eSIM':'SIM vật lý'} · {s.batch}</span></div>)}</div>}
    </div>
    <div className="px-5 py-4 border-t border-slate-100 flex gap-2 sticky bottom-0 bg-white">
      <Button variant="outline" className="flex-1 h-9" onClick={()=>onEdit(dealer)}><Pencil className="w-4 h-4 mr-1.5"/>Chỉnh sửa</Button>
      <Button className={dealer.status==='active'?'flex-1 h-9 bg-red-600 hover:bg-red-700 text-white':'flex-1 h-9 bg-[#F96228] hover:bg-[#E64A12] text-white'} onClick={()=>onToggle(dealer)}>{dealer.status==='active'?<><Ban className="w-4 h-4 mr-1.5"/>Tạm ngưng</>:<><CheckCircle2 className="w-4 h-4 mr-1.5"/>Kích hoạt</>}</Button>
    </div></>}
  </SheetContent></Sheet>;
}
