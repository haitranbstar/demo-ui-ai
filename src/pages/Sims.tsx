import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, UploadCloud, UserPlus, MoreHorizontal, Eye, Lock, LockOpen, Copy, Archive, Smartphone, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog';
import { PageHeader, StatCard, StatusBadge, EmptyState, PaginationBar, TableSkeleton, simStatusMeta, simTypeLabel } from '@/components/shared/ui';
import { SIMS, DEALERS, dealerLabel } from '@/data/mock';
import type { Sim } from '@/types';
import { fmtNum, fmtDate } from '@/lib/format';
import { toast } from 'sonner';
import { ImportDialog, AllocateDialog } from '@/components/sims/dialogs';
import SimDrawer, { copyIccid } from '@/components/sims/SimDrawer';

export default function Sims(){
  const loc=useLocation() as any;
  const [list,setList]=useState<Sim[]>(SIMS);
  const [loading,setLoading]=useState(true);
  const [q,setQ]=useState(loc.state?.search||'');
  const [type,setType]=useState('all'); const [status,setStatus]=useState('all'); const [dealer,setDealer]=useState('all');
  const [page,setPage]=useState(1); const [pageSize,setPageSize]=useState(10);
  const [selected,setSelected]=useState<string[]>([]);
  const [drawer,setDrawer]=useState<Sim|null>(null);
  const [importOpen,setImportOpen]=useState(false);
  const [allocOpen,setAllocOpen]=useState(false); const [allocIds,setAllocIds]=useState<string[]>([]);
  const [lockTarget,setLockTarget]=useState<Sim|null>(null);
  useEffect(()=>{const t=setTimeout(()=>setLoading(false),600);return ()=>clearTimeout(t);},[]);
  useEffect(()=>{if(loc.state?.search){setQ(loc.state.search);setPage(1);}},[loc.state]);

  const filtered=useMemo(()=>list.filter(s=>{
    const hit = (s.iccid+s.msisdn).toLowerCase().includes(q.trim().toLowerCase());
    return hit && (type==='all'||s.type===type) && (status==='all'||s.status===status) && (dealer==='all'|| (dealer==='none'? s.dealerId===null : s.dealerId===dealer));
  }),[list,q,type,status,dealer]);
  const pages=Math.ceil(filtered.length/pageSize)||1;
  const pageList=filtered.slice((page-1)*pageSize,page*pageSize);
  const allPageSelected = pageList.length>0 && pageList.every(s=>selected.includes(s.id));
  const toggleAll=(v:boolean)=> setSelected(v? [...new Set([...selected,...pageList.map(s=>s.id)])] : selected.filter(id=>!pageList.some(s=>s.id===id)));
  const toggleOne=(id:string,v:boolean)=> setSelected(v?[...selected,id]:selected.filter(x=>x!==id));
  const reset=()=>{setQ('');setType('all');setStatus('all');setDealer('all');setPage(1);setSelected([]);};

  const doAllocate=(dealerId:string)=>{
    setList(list.map(s=>allocIds.includes(s.id)?{...s,dealerId,status:'allocated' as const}:s));
    const d=DEALERS.find(x=>x.id===dealerId);
    toast.success('Phân bổ SIM thành công',{description:`${allocIds.length} SIM đã phân bổ cho ${d?.code} — ${d?.name}.`});
    setSelected([]); setAllocIds([]); setDrawer(null);
  };
  const doLock=()=>{ if(!lockTarget) return; const locked=lockTarget.status!=='locked';
    setList(list.map(s=>s.id===lockTarget.id?{...s,status:locked?'locked':'in_stock',dealerId:locked?s.dealerId:null}:s));
    toast.success(locked?'Đã khóa SIM':'Đã mở khóa SIM',{description:`${lockTarget.msisdn} · ICCID …${lockTarget.iccid.slice(-6)}`});
    setDrawer(null); setLockTarget(null); };

  return <div>
    <PageHeader title="Quản lý kho SIM" desc="Theo dõi tồn kho SIM vật lý và eSIM, phân bổ cho đại lý trên toàn quốc.">
      <Button variant="outline" className="h-9 bg-white" onClick={()=>setImportOpen(true)}><UploadCloud className="w-4 h-4 mr-1.5"/>Nhập SIM (CSV)</Button>
      <Button className="h-9 bg-[#F96228] hover:bg-[#E64A12] text-white" onClick={()=>{ if(selected.length===0){toast.error('Chưa chọn SIM nào',{description:'Vui lòng tích chọn ít nhất 1 SIM trong kho để phân bổ.'});return;} setAllocIds(selected); setAllocOpen(true);}}><UserPlus className="w-4 h-4 mr-1.5"/>Phân bổ SIM{selected.length>0?` (${selected.length})`:''}</Button>
    </PageHeader>

    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
      <StatCard label="Tổng SIM trong kho" value={fmtNum(list.filter(s=>s.status==='in_stock').length+8120)} sub="sẵn sàng phân bổ" icon={Archive}/>
      <StatCard label="Đã phân bổ" value={fmtNum(list.filter(s=>s.status==='allocated').length+5980)} sub="tại đại lý" icon={Smartphone} accent="#7C3AED"/>
      <StatCard label="Đã kích hoạt" value={fmtNum(list.filter(s=>s.status==='activated').length+24540)} sub="thuê bao đang dùng" delta={12.4} icon={CheckCircle2} accent="#16A34A"/>
      <StatCard label="Bị khóa" value={fmtNum(list.filter(s=>s.status==='locked').length+298)} sub="cần xử lý / thu hồi" icon={ShieldAlert} accent="#DC2626"/>
    </div>

    {selected.length>0&&<div className="mb-3 flex flex-wrap items-center gap-3 rounded-lg bg-[#FFF7F2] border border-[#FBD9C4] px-4 py-2.5">
      <p className="text-[13px] font-medium text-slate-800">Đã chọn <b className="tabular-nums">{selected.length}</b> SIM</p>
      <Button size="sm" className="h-8 bg-[#F96228] hover:bg-[#E64A12] text-white" onClick={()=>{setAllocIds(selected);setAllocOpen(true);}}>Phân bổ hàng loạt</Button>
      <button className="text-[12px] text-slate-500 hover:text-slate-800" onClick={()=>setSelected([])}>Bỏ chọn tất cả</button>
    </div>}

    <div className="bg-white border border-slate-200 rounded-lg shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
        <div className="relative flex-1 min-w-[220px] max-w-sm"><Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"/><Input value={q} onChange={e=>{setQ(e.target.value);setPage(1);}} placeholder="Tìm theo ICCID hoặc số thuê bao…" className="pl-9 h-9 text-[13px] tabular-nums"/></div>
        <Select value={type} onValueChange={v=>{setType(v);setPage(1);}}><SelectTrigger className="w-[150px] h-9 text-[13px]"><SelectValue placeholder="Loại SIM"/></SelectTrigger><SelectContent><SelectItem value="all">Tất cả loại SIM</SelectItem><SelectItem value="physical">SIM vật lý</SelectItem><SelectItem value="esim">eSIM</SelectItem></SelectContent></Select>
        <Select value={status} onValueChange={v=>{setStatus(v);setPage(1);}}><SelectTrigger className="w-[150px] h-9 text-[13px]"><SelectValue placeholder="Trạng thái"/></SelectTrigger><SelectContent><SelectItem value="all">Tất cả trạng thái</SelectItem><SelectItem value="in_stock">Trong kho</SelectItem><SelectItem value="allocated">Đã phân bổ</SelectItem><SelectItem value="activated">Đã kích hoạt</SelectItem><SelectItem value="locked">Bị khóa</SelectItem></SelectContent></Select>
        <Select value={dealer} onValueChange={v=>{setDealer(v);setPage(1);}}><SelectTrigger className="w-[210px] h-9 text-[13px]"><SelectValue placeholder="Đại lý"/></SelectTrigger><SelectContent><SelectItem value="all">Tất cả đại lý</SelectItem><SelectItem value="none">Chưa phân bổ</SelectItem>{DEALERS.slice(0,12).map(d=><SelectItem key={d.id} value={d.id}>{d.code} — {d.name}</SelectItem>)}</SelectContent></Select>
      </div>

      {loading? <TableSkeleton cols={8}/> : filtered.length===0? <EmptyState onReset={reset}/> : <>
      <div className="overflow-x-auto"><Table>
        <TableHeader><TableRow className="border-slate-100 hover:bg-transparent bg-slate-50/60">
          <TableHead className="pl-4 w-10"><Checkbox checked={allPageSelected} onCheckedChange={v=>toggleAll(!!v)} aria-label="Chọn tất cả trang này"/></TableHead>
          <TableHead className="text-[12px]">ICCID</TableHead><TableHead className="text-[12px]">Số thuê bao (MSISDN)</TableHead><TableHead className="text-[12px]">Loại SIM</TableHead><TableHead className="text-[12px]">Lô nhập</TableHead><TableHead className="text-[12px]">Đại lý</TableHead><TableHead className="text-[12px]">Trạng thái</TableHead><TableHead className="text-[12px]">Ngày nhập kho</TableHead><TableHead className="text-[12px] text-right pr-4">Thao tác</TableHead>
        </TableRow></TableHeader>
        <TableBody>{pageList.map(s=><TableRow key={s.id} className="border-slate-50 hover:bg-slate-50/60 cursor-pointer" onClick={()=>setDrawer(s)}>
          <TableCell className="pl-4" onClick={e=>e.stopPropagation()}><Checkbox checked={selected.includes(s.id)} onCheckedChange={v=>toggleOne(s.id,!!v)} aria-label={`Chọn ${s.msisdn}`}/></TableCell>
          <TableCell className="tabular-nums font-mono text-[12px] text-slate-700">{s.iccid}</TableCell>
          <TableCell className="tabular-nums font-medium text-[13px]">{s.msisdn}</TableCell>
          <TableCell><span className="inline-flex items-center gap-1.5 text-[13px]"><span className={'w-1.5 h-1.5 rounded-full '+(s.type==='esim'?'bg-violet-500':'bg-sky-500')}/>{simTypeLabel[s.type]}</span></TableCell>
          <TableCell className="tabular-nums text-[13px]">{s.batch}</TableCell>
          <TableCell className="text-[12px] max-w-[200px] truncate" title={dealerLabel(s.dealerId)}>{s.dealerId? dealerLabel(s.dealerId): <span className="text-slate-400">— Chưa phân bổ —</span>}</TableCell>
          <TableCell><StatusBadge status={s.status} label={simStatusMeta[s.status].label}/></TableCell>
          <TableCell className="tabular-nums text-[13px]">{fmtDate(s.importedDate)}</TableCell>
          <TableCell className="text-right pr-3" onClick={e=>e.stopPropagation()}>
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4"/></Button></DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={()=>setDrawer(s)}><Eye className="w-4 h-4 mr-2"/>Xem chi tiết</DropdownMenuItem>
              <DropdownMenuItem onClick={()=>copyIccid(s)}><Copy className="w-4 h-4 mr-2"/>Sao chép ICCID</DropdownMenuItem>
              {s.status==='in_stock'&&<DropdownMenuItem onClick={()=>{setAllocIds([s.id]);setAllocOpen(true);}}><UserPlus className="w-4 h-4 mr-2"/>Phân bổ cho đại lý</DropdownMenuItem>}
              <DropdownMenuSeparator/>
              <DropdownMenuItem className={s.status==='locked'?'text-emerald-600':'text-red-600'} onClick={()=>setLockTarget(s)}>{s.status==='locked'?<><LockOpen className="w-4 h-4 mr-2"/>Mở khóa SIM</>:<><Lock className="w-4 h-4 mr-2"/>Khóa SIM</>}</DropdownMenuItem>
            </DropdownMenuContent></DropdownMenu>
          </TableCell>
        </TableRow>)}</TableBody>
      </Table></div>
      <PaginationBar page={page} totalPages={pages} onPage={setPage} total={filtered.length} pageSize={pageSize} onPageSize={n=>{setPageSize(n);setPage(1);}}/>
      </>}
    </div>

    <ImportDialog open={importOpen} onOpenChange={setImportOpen} onImport={news=>{setList([...news,...list]);setPage(1);}}/>
    <AllocateDialog open={allocOpen} onOpenChange={setAllocOpen} count={allocIds.length} onConfirm={doAllocate}/>
    <SimDrawer sim={drawer} onClose={()=>setDrawer(null)} onAllocate={s=>{setAllocIds([s.id]);setAllocOpen(true);}} onToggleLock={s=>setLockTarget(s)}/>
    <AlertDialog open={!!lockTarget} onOpenChange={o=>!o&&setLockTarget(null)}>
      <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>{lockTarget?.status==='locked'?'Mở khóa SIM này?':'Khóa SIM này?'}</AlertDialogTitle>
      <AlertDialogDescription>{lockTarget?.status==='locked'?`SIM ${lockTarget?.msisdn} sẽ trở về trạng thái “Trong kho” và có thể phân bổ lại.`:`SIM ${lockTarget?.msisdn} (ICCID …${lockTarget?.iccid.slice(-6)}) sẽ bị khóa, ngừng kích hoạt và thu hồi khỏi đại lý hiện tại nếu có.`}</AlertDialogDescription></AlertDialogHeader>
      <AlertDialogFooter><AlertDialogCancel>Hủy bỏ</AlertDialogCancel><AlertDialogAction className={lockTarget?.status==='locked'?'bg-[#F96228] hover:bg-[#E64A12]':'bg-red-600 hover:bg-red-700'} onClick={doLock}>{lockTarget?.status==='locked'?'Xác nhận mở khóa':'Xác nhận khóa SIM'}</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
    </AlertDialog>
  </div>;
}
