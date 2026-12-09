import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UploadCloud, FileCheck2, TriangleAlert, XCircle } from 'lucide-react';
import { DEALERS } from '@/data/mock';
import type { Sim } from '@/types';
import { toast } from 'sonner';

export function ImportDialog({open,onOpenChange,onImport}:{open:boolean;onOpenChange:(b:boolean)=>void;onImport:(s:Sim[])=>void}){
  const [text,setText]=useState('8901460250800100012,08982000012,esim,LO-2025-120\n8901460250800100025,08982000025,physical,LO-2025-120\n8901460250800100038,08982000038,esim,LO-2025-120\nsai-dinh-dang,123,unknown,LO-2025-120');
  const [result,setResult]=useState<{ok:Sim[];errs:{line:number;msg:string}[]} | null>(null);
  const [busy,setBusy]=useState(false);
  const validate=()=>{
    setBusy(true);
    setTimeout(()=>{
      const lines=text.split('\n').map(l=>l.trim()).filter(Boolean);
      const ok:Sim[]=[]; const errs:{line:number;msg:string}[]=[];
      lines.forEach((line,idx)=>{
        const [iccid,msisdn,type,batch]=line.split(',').map(x=>x?.trim());
        if(!iccid||iccid.length<18||!/^\d+$/.test(iccid)) errs.push({line:idx+1,msg:'ICCID phải là 19-20 chữ số'});
        else if(!msisdn||!/^0\d{9}$/.test(msisdn)) errs.push({line:idx+1,msg:'MSISDN phải bắt đầu bằng 0 và đủ 10 số'});
        else if(type!=='esim'&&type!=='physical') errs.push({line:idx+1,msg:'Loại SIM phải là esim hoặc physical'});
        else ok.push({id:'imp-'+Date.now()+'-'+idx,iccid,msisdn,type:type as any,batch:batch||'LO-2025-120',dealerId:null,status:'in_stock',importedDate:new Date().toISOString().slice(0,10)});
      });
      setResult({ok,errs}); setBusy(false);
    },700);
  };
  const confirm=()=>{ if(result){ onImport(result.ok); onOpenChange(false); setResult(null); toast.success('Nhập kho thành công',{description:`Đã thêm ${result.ok.length} SIM vào kho (bỏ qua ${result.errs.length} dòng lỗi).`}); } };
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="sm:max-w-[600px] max-h-[92vh] overflow-y-auto">
    <DialogHeader><DialogTitle className="text-[16px]">Nhập SIM từ CSV</DialogTitle><p className="text-[12px] text-slate-500">Dán nội dung CSV — mỗi dòng: <span className="tabular-nums font-mono">ICCID,MSISDN,loại SIM (esim/physical),lô nhập</span>. Hệ thống sẽ kiểm tra và mô phỏng kết quả trước khi nhập kho.</p></DialogHeader>
    <div className="space-y-3">
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3 flex items-center gap-3"><UploadCloud className="w-5 h-5 text-[#F96228] shrink-0"/><p className="text-[12px] text-slate-600">Có thể dán dữ liệu từ Excel/CSV (tối đa 1.000 dòng/lần). Dữ liệu mẫu đã được điền sẵn bên dưới.</p></div>
      <Textarea value={text} onChange={e=>{setText(e.target.value);setResult(null);}} rows={6} className="font-mono text-[12px] tabular-nums"/>
      {result&&<div className="space-y-2">
        <p className="text-[13px] font-medium flex items-center gap-1.5"><FileCheck2 className="w-4 h-4 text-emerald-600"/>Hợp lệ: {result.ok.length} SIM</p>
        {result.errs.length>0&&<div className="rounded-md bg-red-50 border border-red-100 p-3 space-y-1">{result.errs.map((e,i)=><p key={i} className="text-[12px] text-red-700 flex gap-1.5"><XCircle className="w-3.5 h-3.5 mt-0.5 shrink-0"/>Dòng {e.line}: {e.msg}</p>)}</div>}
        {result.ok.length>0&&<p className="text-[12px] text-slate-500 flex gap-1.5"><TriangleAlert className="w-3.5 h-3.5 mt-0.5 text-amber-500 shrink-0"/>Các dòng lỗi sẽ bị bỏ qua, không ảnh hưởng các dòng hợp lệ.</p>}
      </div>}
    </div>
    <DialogFooter className="gap-2"><Button variant="outline" onClick={()=>onOpenChange(false)}>Hủy bỏ</Button>{result? <Button className="bg-[#F96228] hover:bg-[#E64A12] text-white" onClick={confirm} disabled={result.ok.length===0}>Nhập {result.ok.length} SIM vào kho</Button> : <Button className="bg-[#F96228] hover:bg-[#E64A12] text-white" onClick={validate} disabled={busy}>{busy?'Đang kiểm tra…':'Kiểm tra dữ liệu'}</Button>}</DialogFooter>
  </DialogContent></Dialog>;
}

export function AllocateDialog({open,onOpenChange,count,onConfirm}:{open:boolean;onOpenChange:(b:boolean)=>void;count:number;onConfirm:(dealerId:string)=>void}){
  const [dealerId,setDealerId]=useState('');
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="sm:max-w-[440px]">
    <DialogHeader><DialogTitle className="text-[16px]">Phân bổ SIM cho đại lý</DialogTitle><p className="text-[12px] text-slate-500">Đang phân bổ <b className="tabular-nums">{count}</b> SIM. Các SIM sẽ chuyển sang trạng thái “Đã phân bổ”.</p></DialogHeader>
    <div className="space-y-2 py-2"><Label className="text-[12px]">Đại lý nhận SIM *</Label>
      <Select value={dealerId} onValueChange={setDealerId}><SelectTrigger className="h-9 text-[13px]"><SelectValue placeholder="Chọn đại lý…"/></SelectTrigger>
      <SelectContent>{DEALERS.filter(d=>d.status==='active').map(d=><SelectItem key={d.id} value={d.id}>{d.code} — {d.name}</SelectItem>)}</SelectContent></Select>
      {!dealerId&&<p className="text-[11px] text-slate-400">Chỉ hiển thị đại lý đang hoạt động.</p>}
    </div>
    <DialogFooter className="gap-2"><Button variant="outline" onClick={()=>onOpenChange(false)}>Hủy bỏ</Button><Button className="bg-[#F96228] hover:bg-[#E64A12] text-white disabled:opacity-50" disabled={!dealerId} onClick={()=>{onConfirm(dealerId);onOpenChange(false);}}>Xác nhận phân bổ</Button></DialogFooter>
  </DialogContent></Dialog>;
}
