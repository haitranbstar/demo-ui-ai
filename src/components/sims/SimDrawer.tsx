import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Smartphone, Cpu, Hash, CalendarDays, Layers, Store, Lock, LockOpen, UserPlus } from 'lucide-react';
import type { Sim } from '@/types';
import { StatusBadge, simStatusMeta, simTypeLabel } from '@/components/shared/ui';
import { fmtDate } from '@/lib/format';
import { dealerLabel } from '@/data/mock';
import { toast } from 'sonner';

export default function SimDrawer({sim,onClose,onAllocate,onToggleLock}:{sim:Sim|null;onClose:()=>void;onAllocate:(s:Sim)=>void;onToggleLock:(s:Sim)=>void}){
  const Row=({icon:Icon,label,value,mono}:{icon:any;label:string;value:string;mono?:boolean})=>(<div className="flex gap-3 py-2.5 border-b border-slate-50"><Icon className="w-4 h-4 text-slate-400 mt-0.5 shrink-0"/><div className="min-w-0"><p className="text-[11px] text-slate-400">{label}</p><p className={'text-[13px] font-medium text-slate-800 break-all '+(mono?'tabular-nums font-mono text-[12px]':'')}>{value}</p></div></div>);
  return <Sheet open={!!sim} onOpenChange={o=>!o&&onClose()}><SheetContent side="right" className="w-full sm:max-w-[400px] overflow-y-auto p-0">
    {sim&&<>
    <SheetHeader className="px-5 pt-5 pb-4 border-b border-slate-100 text-left">
      <div className="flex items-center gap-3 pr-6"><span className="w-11 h-11 rounded-lg bg-[#FFF1E8] text-[#E64A12] flex items-center justify-center shrink-0">{sim.type==='esim'?<Cpu className="w-5 h-5"/>:<Smartphone className="w-5 h-5"/>}</span>
      <div><SheetTitle className="text-[15px] tabular-nums">{sim.msisdn}</SheetTitle><p className="text-[12px] text-slate-500">{simTypeLabel[sim.type]} · Lô {sim.batch}</p></div></div>
      <div className="mt-3 flex gap-2"><StatusBadge status={sim.status} label={simStatusMeta[sim.status].label}/></div>
    </SheetHeader>
    <div className="px-5 py-4">
      <Row icon={Hash} label="ICCID" value={sim.iccid} mono/>
      <Row icon={Layers} label="Lô nhập kho" value={sim.batch}/>
      <Row icon={Store} label="Đại lý sở hữu" value={dealerLabel(sim.dealerId)}/>
      <Row icon={CalendarDays} label="Ngày nhập kho" value={fmtDate(sim.importedDate)}/>
      {sim.activatedDate&&<Row icon={CalendarDays} label="Ngày kích hoạt" value={fmtDate(sim.activatedDate)}/>}
      <div className="mt-4 rounded-lg bg-slate-50 p-3 text-[12px] text-slate-500 leading-5">SIM thuộc mạng lưới Vietnamobile. Trạng thái được đồng bộ theo thời gian thực từ hệ thống BSS khi có thay đổi nghiệp vụ (kích hoạt, khóa thuê bao, phân bổ).</div>
    </div>
    <div className="px-5 py-4 border-t border-slate-100 flex gap-2 sticky bottom-0 bg-white">
      {sim.status==='in_stock'&&<Button className="flex-1 h-9 bg-[#F96228] hover:bg-[#E64A12] text-white" onClick={()=>onAllocate(sim)}><UserPlus className="w-4 h-4 mr-1.5"/>Phân bổ</Button>}
      {sim.status!=='locked'?<Button variant="outline" className="flex-1 h-9 text-red-600 border-red-200 hover:bg-red-50" onClick={()=>onToggleLock(sim)}><Lock className="w-4 h-4 mr-1.5"/>Khóa SIM</Button>:<Button variant="outline" className="flex-1 h-9 text-emerald-600 border-emerald-200 hover:bg-emerald-50" onClick={()=>onToggleLock(sim)}><LockOpen className="w-4 h-4 mr-1.5"/>Mở khóa</Button>}
    </div></>}
  </SheetContent></Sheet>;
}
export const copyIccid=(s:Sim)=>{ navigator.clipboard?.writeText(s.iccid).catch(()=>{}); toast.success('Đã sao chép ICCID',{description:s.iccid}); };
