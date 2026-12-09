import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Dealer } from '@/types';
import { toast } from 'sonner';

export type DealerForm = Omit<Dealer,'id'|'simsSold'|'balance'|'joinedDate'|'code'> & {code?:string};
const empty: DealerForm = {name:'',region:'Miền Bắc',province:'Hà Nội',contactName:'',phone:'',email:'',address:'',taxCode:'',status:'pending'};

export default function DealerDialog({open,onOpenChange,initial,onSave}:{open:boolean;onOpenChange:(b:boolean)=>void;initial:Dealer|null;onSave:(f:DealerForm)=>void}){
  const [f,setF]=useState<DealerForm>(empty);
  const [err,setErr]=useState<Record<string,string>>({});
  useEffect(()=>{ if(open){ setF(initial?{name:initial.name,region:initial.region,province:initial.province,contactName:initial.contactName,phone:initial.phone,email:initial.email,address:initial.address,taxCode:initial.taxCode,status:initial.status,code:initial.code}:empty); setErr({}); } },[open,initial]);
  const set=(k:string,v:string)=>{setF(prev=>({...prev,[k]:v})); setErr(prev=>({...prev,[k]:''}));};
  const submit=()=>{
    const e:Record<string,string>={};
    if(f.name.trim().length<6) e.name='Tên đại lý phải có ít nhất 6 ký tự';
    if(!f.contactName.trim()) e.contactName='Vui lòng nhập người liên hệ';
    if(!/^0\d{9,10}$/.test(f.phone.replace(/\s/g,''))) e.phone='Số điện thoại không hợp lệ (bắt đầu bằng 0, 10-11 số)';
    if(f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email='Email không hợp lệ';
    if(f.taxCode && !/^\d{10,13}$/.test(f.taxCode.replace(/\s/g,''))) e.taxCode='Mã số thuế phải gồm 10-13 chữ số';
    if(!f.address.trim()) e.address='Vui lòng nhập địa chỉ';
    setErr(e);
    if(Object.keys(e).length){ toast.error('Kiểm tra dữ liệu chưa hợp lệ',{description:'Vui lòng sửa các trường được đánh dấu đỏ.'}); return; }
    onSave(f);
  };
  const Field=({label,k,req,ph,hint}:{label:string;k:keyof DealerForm;req?:boolean;ph?:string;hint?:string})=>(
    <div className="space-y-1.5"><Label className="text-[12px]">{label}{req&&<span className="text-red-500"> *</span>}</Label>
    <Input value={String((f as any)[k]||'')} onChange={e=>set(k,e.target.value)} placeholder={ph} className={err[k]?'border-red-400 h-9 text-[13px]':'h-9 text-[13px]'}/>
    {err[k]?<p className="text-[11px] text-red-600">{err[k]}</p>:hint?<p className="text-[11px] text-slate-400">{hint}</p>:null}</div>
  );
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="sm:max-w-[560px] max-h-[92vh] overflow-y-auto">
    <DialogHeader><DialogTitle className="text-[16px]">{initial?'Chỉnh sửa đại lý':'Tạo đại lý mới'}</DialogTitle><p className="text-[12px] text-slate-500">{initial?`Cập nhật thông tin ${initial.code}`:'Mã đại lý sẽ được hệ thống tự động cấp (DLxxx).'}</p></DialogHeader>
    <div className="grid sm:grid-cols-2 gap-4 py-1">
      <div className="sm:col-span-2"><Field label="Tên đại lý / doanh nghiệp" k="name" req ph="VD: Công ty TNHH TM Dịch vụ Viễn thông"/></div>
      <div className="space-y-1.5"><Label className="text-[12px]">Khu vực *</Label><Select value={f.region} onValueChange={v=>set('region',v)}><SelectTrigger className="h-9 text-[13px]"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="Miền Bắc">Miền Bắc</SelectItem><SelectItem value="Miền Trung">Miền Trung</SelectItem><SelectItem value="Miền Nam">Miền Nam</SelectItem></SelectContent></Select></div>
      <Field label="Tỉnh / Thành phố" k="province" req ph="Hà Nội"/>
      <Field label="Người liên hệ" k="contactName" req ph="Họ tên đầy đủ"/>
      <Field label="Số điện thoại" k="phone" req ph="0983 214 567"/>
      <Field label="Email" k="email" ph="ten@congty.vn"/>
      <Field label="Mã số thuế" k="taxCode" ph="0101847256" hint="10-13 chữ số"/>
      <div className="space-y-1.5"><Label className="text-[12px]">Trạng thái</Label><Select value={f.status} onValueChange={v=>set('status',v)}><SelectTrigger className="h-9 text-[13px]"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="active">Đang hoạt động</SelectItem><SelectItem value="pending">Chờ duyệt</SelectItem><SelectItem value="inactive">Tạm ngưng</SelectItem></SelectContent></Select></div>
      <div className="sm:col-span-2"><Field label="Địa chỉ trụ sở / cửa hàng" k="address" req ph="Số nhà, đường, quận/huyện, tỉnh/thành"/></div>
    </div>
    <DialogFooter className="gap-2"><Button variant="outline" onClick={()=>onOpenChange(false)}>Hủy bỏ</Button><Button className="bg-[#F96228] hover:bg-[#E64A12] text-white" onClick={submit}>{initial?'Lưu thay đổi':'Tạo đại lý'}</Button></DialogFooter>
  </DialogContent></Dialog>;
}
