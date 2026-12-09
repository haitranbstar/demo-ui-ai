import { useNavigate } from 'react-router-dom';
import { Construction, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/ui';

export default function ComingSoon({title,desc}:{title:string;desc:string}){
  const nav=useNavigate();
  return <div>
    <PageHeader title={title} desc={desc}/>
    <div className="bg-white border border-slate-200 rounded-lg py-16 px-6 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mx-auto w-14 h-14 rounded-full bg-[#FFF1E8] flex items-center justify-center"><Construction className="w-6 h-6 text-[#F96228]"/></div>
      <h2 className="mt-4 text-[16px] font-semibold text-slate-900">Đang phát triển</h2>
      <p className="mt-1.5 text-[13px] text-slate-500 max-w-md mx-auto leading-5">Tính năng <b>{title}</b> đang được đội ngũ phát triển hoàn thiện. Trong phiên bản prototype này, bạn có thể trải nghiệm đầy đủ Tổng quan, Quản lý đại lý và Quản lý kho SIM.</p>
      <Button className="mt-5 bg-[#F96228] hover:bg-[#E64A12] text-white h-9" onClick={()=>nav('/')}><ArrowLeft className="w-4 h-4 mr-1.5"/>Về trang Tổng quan</Button>
    </div>
  </div>;
}
