import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Plus, Download, MoreHorizontal, Eye, Pencil, Ban, CheckCircle2, Store, Users, Wallet, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog';
import { PageHeader, StatCard, StatusBadge, EmptyState, PaginationBar, TableSkeleton, dealerStatusLabel } from '@/components/shared/ui';
import { DEALERS } from '@/data/mock';
import type { Dealer } from '@/types';
import { fmtNum, fmtVND, fmtDate, downloadCSV, initials, delay } from '@/lib/format';
import { toast } from 'sonner';
import DealerDialog, { type DealerForm } from '@/components/dealers/DealerDialog';
import DealerDrawer from '@/components/dealers/DealerDrawer';

type SortKey='name'|'simsSold'|'balance'|'code';
export default function Dealers(){
  const loc=useLocation() as any;
  const [list,setList]=useState<Dealer[]>(DEALERS);
  const [loading,setLoading]=useState(true);
  const [q,setQ]=useState(loc.state?.search||'');
  const [status,setStatus]=useState('all'); const [region,setRegion]=useState('all');
  const [sortKey,setSortKey]=useState<SortKey>('simsSold'); const [sortDir,setSortDir]=useState<1|-1>(-1);
  const [page,setPage]=useState(1); const [pageSize,setPageSize]=useState(10);
  const [dialogOpen,setDialogOpen]=useState(false); const [editing,setEditing]=useState<Dealer|null>(null);
  const [drawer,setDrawer]=useState<Dealer|null>(null);
  const [confirm,setConfirm]=useState<Dealer|null>(null);
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),650); return ()=>clearTimeout(t); },[]);
  useEffect(()=>{ if(loc.state?.search){ setQ(loc.state.search); setPage(1);} },[loc.state]);
  const filtered=useMemo(()=>{
    let r=list.filter(d=> (d.name+' '+d.code).toLowerCase().includes(q.trim().toLowerCase()) && (status==='all'||d.status===status) && (region==='all'||d.region===region));
    r=[...r].sort((a,b)=>{ const x:any=a[sortKey],y:any=b[sortKey]; return (typeof x==='string'? x.localeCompare(y,'vi'): x-y)*sortDir; });
    return r;
  },[list,q,status,region,sortKey,sortDir]);
  const pages=Math.ceil(filtered.length/pageSize)||1; const pageList=filtered.slice((page-1)*pageSize,page*pageSize);
  const toggleSort=(k:SortKey)=>{ if(k===sortKey) setSortDir(sortDir===1?-1:1); else {setSortKey(k); setSortDir(-1);} };
  const exportCSV=()=>{ downloadCSV('danh-sach-dai-ly.csv',['Mã đại lý','Tên đại lý','Khu vực','Tỉnh/TP','Người liên hệ','Số điện thoại','Email','SIM đã bán','Số dư','Trạng thái'], filtered.map(d=>[d.code,d.name,d.region,d.province,d.contactName,d.phone,d.email,d.simsSold,d.balance,dealerStatusLabel[d.status]])); toast.success('Đã xuất CSV',{description:`${filtered.length} đại lý trong bộ lọc hiện tại.`}); };
  const save=(f:DealerForm)=>{
    if(editing){ setList(list.map(d=>d.id===editing.id?{...d,...f}:d)); toast.success('Cập nhật đại lý thành công',{description:`${editing.code} — ${f.name}`}); }
    else { const code='DL'+String(list.length+1).padStart(3,'0'); const nd:Dealer={id:'d'+Date.now(),code,...f,simsSold:0,balance:0,joinedDate:new Date().toISOString().slice(0,10)}; setList([nd,...list]); toast.success('Tạo đại lý thành công',{description:`Mã ${code} đã được cấp cho ${f.name}.`}); }
    setDialogOpen(false); setEditing(null);
  };
  const doToggle=async()=>{ if(!confirm) return; await delay(300); const toInactive=confirm.status==='active'; setList(list.map(d=>d.id===confirm.id?{...d,status:toInactive?'inactive':'active'}:d)); toast.success(toInactive?'Đã tạm ngưng đại lý':'Đã kích hoạt đại lý',{description:`${confirm.code} — ${confirm.name}`}); setConfirm(null); };
  const reset=()=>{setQ('');setStatus('all');setRegion('all');setPage(1);};
  const Head=({label,k,cls}:{label:string;k:SortKey;cls?:string})=>(<TableHead className={cls}><button onClick={()=>toggleSort(k)} className="inline-flex items-center gap-1 hover:text-slate-900 text-[12px] font-medium">{label}<span className={sortKey===k?'text-[#F96228]':'text-slate-300'}>{sortKey===k?(sortDir===1?'↑':'↓'):'↕'}</span></button></TableHead>);

  return <div>
    <PageHeader title="Quản lý đại lý" desc="Quản lý mạng lưới đại lý phân phối SIM & eSIM trên toàn quốc.">
      <Button variant="outline" className="h-9 bg-white" onClick={exportCSV}><Download className="w-4 h-4 mr-1.5"/>Xuất CSV</Button>
      <Button className="h-9 bg-[#F96228] hover:bg-[#E64A12] text-white" onClick={()=>{setEditing(null);setDialogOpen(true);}}><Plus className="w-4 h-4 mr-1.5"/>Tạo đại lý</Button>
    </PageHeader>
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
      <StatCard label="Tổng đại lý" value={fmtNum(list.length+100)} sub="toàn hệ thống" icon={Store}/>
      <StatCard label="Đang hoạt động" value={fmtNum(list.filter(d=>d.status==='active').length+89)} sub="chiếm 87,5%" delta={4.2} icon={CheckCircle2} accent="#16A34A"/>
      <StatCard label="Chờ duyệt" value={fmtNum(list.filter(d=>d.status==='pending').length)} sub="hồ sơ chờ xác minh" icon={Clock} accent="#D97706"/>
      <StatCard label="Tổng số dư đại lý" value={fmtVND(list.reduce((s,d)=>s+d.balance,0))} sub="ví phân phối" icon={Wallet} accent="#7C3AED"/>
    </div>
    <div className="bg-white border border-slate-200 rounded-lg shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
        <div className="relative flex-1 min-w-[220px] max-w-sm"><Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"/><Input value={q} onChange={e=>{setQ(e.target.value);setPage(1);}} placeholder="Tìm theo tên hoặc mã đại lý (DL0xx)…" className="pl-9 h-9 text-[13px]"/></div>
        <Select value={status} onValueChange={v=>{setStatus(v);setPage(1);}}><SelectTrigger className="w-[168px] h-9 text-[13px]"><SelectValue placeholder="Trạng thái"/></SelectTrigger><SelectContent><SelectItem value="all">Tất cả trạng thái</SelectItem><SelectItem value="active">Đang hoạt động</SelectItem><SelectItem value="pending">Chờ duyệt</SelectItem><SelectItem value="inactive">Tạm ngưng</SelectItem></SelectContent></Select>
        <Select value={region} onValueChange={v=>{setRegion(v);setPage(1);}}><SelectTrigger className="w-[148px] h-9 text-[13px]"><SelectValue placeholder="Khu vực"/></SelectTrigger><SelectContent><SelectItem value="all">Tất cả khu vực</SelectItem><SelectItem value="Miền Bắc">Miền Bắc</SelectItem><SelectItem value="Miền Trung">Miền Trung</SelectItem><SelectItem value="Miền Nam">Miền Nam</SelectItem></SelectContent></Select>
        <span className="ml-auto text-[12px] text-slate-400 tabular-nums"><Users className="w-3.5 h-3.5 inline -mt-0.5 mr-1"/>{filtered.length} kết quả</span>
      </div>
      {loading? <TableSkeleton cols={8}/> : filtered.length===0? <EmptyState onReset={reset}/> : <>
      <div className="overflow-x-auto"><Table>
        <TableHeader><TableRow className="border-slate-100 hover:bg-transparent bg-slate-50/60">
          <Head label="Mã đại lý" k="code" cls="pl-4"/><Head label="Tên đại lý" k="name"/><TableHead className="text-[12px]">Khu vực</TableHead><TableHead className="text-[12px]">Người liên hệ</TableHead><Head label="SIM đã bán" k="simsSold" cls="text-right"/><Head label="Số dư" k="balance" cls="text-right"/><TableHead className="text-[12px]">Trạng thái</TableHead><TableHead className="text-[12px] text-right pr-4">Thao tác</TableHead>
        </TableRow></TableHeader>
        <TableBody>{pageList.map(d=><TableRow key={d.id} className="border-slate-50 hover:bg-slate-50/60 cursor-pointer" onClick={()=>setDrawer(d)}>
          <TableCell className="pl-4 tabular-nums font-medium text-[13px]">{d.code}</TableCell>
          <TableCell><p className="text-[13px] font-medium text-slate-800 max-w-[240px] truncate">{d.name}</p><p className="text-[11px] text-slate-400">{d.province}</p></TableCell>
          <TableCell className="text-[13px]">{d.region}</TableCell>
          <TableCell><p className="text-[13px]">{d.contactName}</p><p className="text-[11px] text-slate-400 tabular-nums">{d.phone}</p></TableCell>
          <TableCell className="text-right tabular-nums text-[13px]">{fmtNum(d.simsSold)}</TableCell>
          <TableCell className="text-right tabular-nums text-[13px] font-medium">{fmtVND(d.balance)}</TableCell>
          <TableCell><StatusBadge status={d.status} label={dealerStatusLabel[d.status]}/></TableCell>
          <TableCell className="text-right pr-3" onClick={e=>e.stopPropagation()}>
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4"/></Button></DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={()=>setDrawer(d)}><Eye className="w-4 h-4 mr-2"/>Xem chi tiết</DropdownMenuItem>
              <DropdownMenuItem onClick={()=>{setEditing(d);setDialogOpen(true);}}><Pencil className="w-4 h-4 mr-2"/>Chỉnh sửa</DropdownMenuItem>
              <DropdownMenuSeparator/>
              <DropdownMenuItem className={d.status==='active'?'text-red-600':'text-emerald-600'} onClick={()=>setConfirm(d)}>{d.status==='active'?<><Ban className="w-4 h-4 mr-2"/>Tạm ngưng</>:<><CheckCircle2 className="w-4 h-4 mr-2"/>Kích hoạt lại</>}</DropdownMenuItem>
            </DropdownMenuContent></DropdownMenu>
          </TableCell>
        </TableRow>)}</TableBody>
      </Table></div>
      <PaginationBar page={page} totalPages={pages} onPage={setPage} total={filtered.length} pageSize={pageSize} onPageSize={n=>{setPageSize(n);setPage(1);}}/>
      </>}
    </div>
    <DealerDialog open={dialogOpen} onOpenChange={setDialogOpen} initial={editing} onSave={save}/>
    <DealerDrawer dealer={drawer} onClose={()=>setDrawer(null)} onEdit={d=>{setDrawer(null);setEditing(d);setDialogOpen(true);}} onToggle={d=>{setDrawer(null);setConfirm(d);}}/>
    <AlertDialog open={!!confirm} onOpenChange={o=>!o&&setConfirm(null)}>
      <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>{confirm?.status==='active'?'Tạm ngưng đại lý này?':'Kích hoạt lại đại lý?'}</AlertDialogTitle>
      <AlertDialogDescription>{confirm?.status==='active'?`Đại lý ${confirm?.code} — ${confirm?.name} sẽ không thể nhận phân bổ SIM và thực hiện giao dịch cho đến khi được kích hoạt lại.`:`Đại lý ${confirm?.code} sẽ được phép nhận phân bổ SIM và giao dịch trở lại.`}</AlertDialogDescription></AlertDialogHeader>
      <AlertDialogFooter><AlertDialogCancel>Hủy bỏ</AlertDialogCancel><AlertDialogAction className={confirm?.status==='active'?'bg-red-600 hover:bg-red-700':'bg-[#F96228] hover:bg-[#E64A12]'} onClick={doToggle}>{confirm?.status==='active'?'Xác nhận tạm ngưng':'Kích hoạt đại lý'}</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
    </AlertDialog>
  </div>;
}
