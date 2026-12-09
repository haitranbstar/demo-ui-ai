import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { DealerStatus, SimStatus, SimType } from '@/types';
import { fmtNum } from '@/lib/format';

export function PageHeader({title,desc,children}:{title:string;desc?:string;children?:React.ReactNode}){
  return <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
    <div><h1 className="text-[20px] leading-6 font-semibold text-slate-900 tracking-tight">{title}</h1>{desc&&<p className="text-[13px] text-slate-500 mt-1">{desc}</p>}</div>
    {children&&<div className="flex flex-wrap items-center gap-2">{children}</div>}
  </div>;
}
export function StatCard({label,value,sub,delta,icon:Icon,accent}:{label:string;value:string;sub?:string;delta?:number;icon:any;accent?:string}){
  const up = (delta??0)>=0;
  return <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
    <div className="flex items-center justify-between">
      <p className="text-[12px] font-medium text-slate-500">{label}</p>
      <span className="w-8 h-8 rounded-md flex items-center justify-center" style={{background: accent? accent+'14':'#FFF1E8', color: accent||'#F96228'}}><Icon className="w-4 h-4"/></span>
    </div>
    <p className="text-[22px] leading-7 font-semibold text-slate-900 tabular-nums mt-2">{value}</p>
    <div className="flex items-center gap-2 mt-1">
      {delta!==undefined && <span className={cn('inline-flex items-center gap-0.5 text-[11px] font-medium', up?'text-emerald-600':'text-red-600')}>{up?<TrendingUp className="w-3 h-3"/>:<TrendingDown className="w-3 h-3"/>}{up?'+':''}{delta}%</span>}
      {sub&&<span className="text-[11px] text-slate-400">{sub}</span>}
    </div>
  </div>;
}
const badgeCls: Record<string,string> = {
  active:'bg-emerald-50 text-emerald-700 border-emerald-200',
  inactive:'bg-slate-100 text-slate-600 border-slate-200',
  pending:'bg-amber-50 text-amber-700 border-amber-200',
  in_stock:'bg-sky-50 text-sky-700 border-sky-200',
  allocated:'bg-violet-50 text-violet-700 border-violet-200',
  activated:'bg-emerald-50 text-emerald-700 border-emerald-200',
  locked:'bg-red-50 text-red-600 border-red-200',
  'Hoàn thành':'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Đang xử lý':'bg-amber-50 text-amber-700 border-amber-200',
  'Thất bại':'bg-red-50 text-red-600 border-red-200',
};
const dotCls: Record<string,string> = {active:'bg-emerald-500',inactive:'bg-slate-400',pending:'bg-amber-500',in_stock:'bg-sky-500',allocated:'bg-violet-500',activated:'bg-emerald-500',locked:'bg-red-500','Hoàn thành':'bg-emerald-500','Đang xử lý':'bg-amber-500','Thất bại':'bg-red-500'};
export function StatusBadge({status,label}:{status:string;label?:string}){
  return <Badge variant="outline" className={cn('rounded-full font-medium text-[11px] px-2 py-0.5 gap-1.5 shadow-none', badgeCls[status]||'bg-slate-50 text-slate-600 border-slate-200')}><span className={cn('w-1.5 h-1.5 rounded-full', dotCls[status]||'bg-slate-400')}/>{label||status}</Badge>;
}
export const dealerStatusLabel: Record<DealerStatus,string> = {active:'Đang hoạt động',inactive:'Tạm ngưng',pending:'Chờ duyệt'};
export const simStatusMeta: Record<SimStatus,{label:string}> = {in_stock:{label:'Trong kho'},allocated:{label:'Đã phân bổ'},activated:{label:'Đã kích hoạt'},locked:{label:'Bị khóa'}};
export const simTypeLabel: Record<SimType,string> = {physical:'SIM vật lý',esim:'eSIM'};

export function EmptyState({title='Không tìm thấy kết quả',desc='Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm.',onReset}:{title?:string;desc?:string;onReset?:()=>void}){
  return <div className="py-14 text-center">
    <div className="mx-auto w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-lg font-semibold">∅</div>
    <p className="mt-3 text-[14px] font-medium text-slate-800">{title}</p><p className="text-[13px] text-slate-500 mt-1">{desc}</p>
    {onReset&&<button onClick={onReset} className="mt-4 text-[13px] font-medium text-[#F96228] hover:underline">Xóa bộ lọc</button>}
  </div>;
}
export function TableSkeleton({rows=6,cols=6}:{rows?:number;cols?:number}){
  return <div className="p-4 space-y-3">{Array.from({length:rows}).map((_,r)=><div key={r} className="flex gap-3">{Array.from({length:cols}).map((_,c)=><div key={c} className="h-4 rounded bg-slate-100 animate-pulse" style={{flex:1}}/>)}</div>)}</div>;
}
export function PaginationBar({page,totalPages,onPage,total,pageSize,onPageSize}:{page:number;totalPages:number;onPage:(p:number)=>void;total:number;pageSize:number;onPageSize:(n:number)=>void}){
  return <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-slate-100">
    <p className="text-[12px] text-slate-500">Hiển thị <span className="font-medium text-slate-700 tabular-nums">{total===0?0:(page-1)*pageSize+1}–{Math.min(page*pageSize,total)}</span> / <span className="tabular-nums font-medium text-slate-700">{fmtNum(total)}</span> bản ghi</p>
    <div className="flex items-center gap-2">
      <select value={pageSize} onChange={e=>onPageSize(Number(e.target.value))} className="h-8 text-[12px] border border-slate-200 rounded-md px-2 bg-white text-slate-600 outline-none focus:border-[#F96228]">
        {[10,20,50].map(n=><option key={n} value={n}>{n}/trang</option>)}
      </select>
      <button disabled={page<=1} onClick={()=>onPage(page-1)} className="h-8 px-3 text-[12px] rounded-md border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50">Trước</button>
      <span className="text-[12px] text-slate-600 tabular-nums px-1">{page} / {Math.max(totalPages,1)}</span>
      <button disabled={page>=totalPages} onClick={()=>onPage(page+1)} className="h-8 px-3 text-[12px] rounded-md border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50">Sau</button>
    </div>
  </div>;
}
export function sortVal(v:any){ return typeof v==='string'? v.toLowerCase(): v; }
