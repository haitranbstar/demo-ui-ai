import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store, Smartphone, Archive, Banknote, CalendarDays, ArrowRight, Download, CircleAlert, CheckCircle2, Info, ShieldAlert, Workflow } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import { PageHeader, StatCard, StatusBadge } from '@/components/shared/ui';
import { TREND_30, REVENUE_MONTHS, TRANSACTIONS, ACTIVITIES, DEALERS } from '@/data/mock';
import { fmtNum, fmtVND, fmtVNDShort } from '@/lib/format';
import { toast } from 'sonner';

const CustomTip = ({active,payload,label,fmt}:{active?:boolean;payload?:any[];label?:string;fmt:(n:number)=>string})=>{
  if(!active||!payload?.length) return null;
  return <div className="bg-white border border-slate-200 rounded-lg shadow-lg px-3 py-2 text-[12px]"><p className="font-semibold text-slate-800 mb-1">{label}</p>{payload.map((p,i)=><p key={i} className="flex items-center gap-2 tabular-nums"><span className="w-2 h-2 rounded-full" style={{background:p.color||p.fill}}/><span className="text-slate-500">{p.name}:</span><span className="font-semibold text-slate-900">{fmt(p.value)}</span></p>)}</div>;
};
const actIcon:any={sim:Smartphone,revenue:Banknote,dealer:Store,system:Workflow,alert:CircleAlert};

export default function Dashboard(){
  const [range,setRange]=useState('30');
  const nav=useNavigate();
  const trend = useMemo(()=> TREND_30.slice(-Number(range)),[range]);
  const factor = range==='7'?0.24: range==='90'?3.1:1;
  const top5 = [...DEALERS].filter(d=>d.status==='active').sort((a,b)=>b.simsSold-a.simsSold).slice(0,5);
  const inv=[{name:'Trong kho',value:8420,color:'#0EA5E9'},{name:'Đã phân bổ',value:6120,color:'#8B5CF6'},{name:'Đã kích hoạt',value:24580,color:'#16A34A'},{name:'Bị khóa',value:312,color:'#DC2626'}];
  const crm = (label:string)=> toast.success(`Đã áp khoảng: ${label}`,{description:'Dữ liệu biểu đồ đã được cập nhật theo khoảng thời gian.'});

  return <div>
    <PageHeader title="Tổng quan vận hành" desc="Theo dõi hoạt động kích hoạt, doanh thu và tồn kho SIM toàn quốc — cập nhật đến 04/08/2025.">
      <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-md pl-2.5 pr-1 h-9">
        <CalendarDays className="w-4 h-4 text-slate-400"/>
        <Select value={range} onValueChange={v=>{setRange(v); crm(v==='7'?'7 ngày qua':v==='30'?'30 ngày qua':'90 ngày qua');}}>
          <SelectTrigger className="border-0 shadow-none h-8 w-[132px] text-[13px] focus:ring-0"><SelectValue/></SelectTrigger>
          <SelectContent><SelectItem value="7">7 ngày qua</SelectItem><SelectItem value="30">30 ngày qua</SelectItem><SelectItem value="90">90 ngày qua</SelectItem></SelectContent>
        </Select>
      </div>
      <Button variant="outline" className="h-9 bg-white" onClick={()=>toast.success('Đã tạo báo cáo',{description:'File báo cáo tổng quan sẽ được gửi qua email quản trị.'})}><Download className="w-4 h-4 mr-1.5"/>Xuất báo cáo</Button>
    </PageHeader>

    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
      <StatCard label="Tổng số đại lý" value="128" sub="112 đang hoạt động" delta={4.2} icon={Store}/>
      <StatCard label="SIM đã kích hoạt" value={fmtNum(Math.round(24580*factor))} sub="trong kỳ đã chọn" delta={12.4} icon={Smartphone}/>
      <StatCard label="SIM tồn kho" value={fmtNum(8420)} sub="tại kho tổng & chi nhánh" delta={-3.1} icon={Archive} accent="#0284C7"/>
      <StatCard label="Doanh thu tháng" value={fmtVNDShort(Math.round(2450000000*factor))} sub="tháng 8/2025" delta={18.6} icon={Banknote} accent="#16A34A"/>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
      <Card className="xl:col-span-2">
        <CardHeader className="pb-2"><div className="flex justify-between items-start"><div><CardTitle className="text-[15px]">Xu hướng kích hoạt SIM</CardTitle><CardDescription className="text-[12px]">{range} ngày gần nhất · SIM vật lý + eSIM</CardDescription></div><span className="text-[12px] tabular-nums text-slate-500">TB <b className="text-slate-800">{fmtNum(Math.round(trend.reduce((s,d)=>s+d.activations,0)/trend.length))}</b>/ngày</span></div></CardHeader>
        <CardContent className="h-[240px] px-2">
          <ResponsiveContainer width="100%" height="100%"><AreaChart data={trend} margin={{top:8,right:12,left:0,bottom:0}}>
            <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F96228" stopOpacity={0.22}/><stop offset="100%" stopColor="#F96228" stopOpacity={0.02}/></linearGradient></defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false}/><XAxis dataKey="date" tick={{fontSize:11,fill:'#64748B'}} axisLine={false} tickLine={false} interval="preserveStartEnd"/><YAxis tick={{fontSize:11,fill:'#64748B'}} axisLine={false} tickLine={false} width={44} tickFormatter={(v:number)=>fmtNum(v)}/>
            <Tooltip content={<CustomTip fmt={(n:number)=>fmtNum(n)+' SIM'}/>} cursor={{stroke:'#F96228',strokeOpacity:0.3}}/>
            <Area type="monotone" dataKey="activations" name="Kích hoạt" stroke="#F96228" strokeWidth={2} fill="url(#ag)" dot={false} activeDot={{r:4,fill:'#F96228',stroke:'#fff'}}/>
          </AreaChart></ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-[15px]">Trạng thái tồn kho SIM</CardTitle><CardDescription className="text-[12px]">Tổng 39.432 SIM toàn hệ thống</CardDescription></CardHeader>
        <CardContent className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%"><PieChart>
            <Pie data={inv} dataKey="value" nameKey="name" innerRadius={52} outerRadius={78} paddingAngle={2} strokeWidth={0}>{inv.map((e,i)=><Cell key={i} fill={e.color}/>)}</Pie>
            <Tooltip content={<CustomTip fmt={(n:number)=>fmtNum(n)+' SIM'}/>} formatter={(v:any)=>[fmtNum(v)+' SIM','']}/>
            <Legend formatter={(v:string)=>v} iconSize={9} wrapperStyle={{fontSize:12}}/>
          </PieChart></ResponsiveContainer>
        </CardContent>
      </Card>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
      <Card className="xl:col-span-2">
        <CardHeader className="pb-2"><CardTitle className="text-[15px]">Doanh thu theo tháng</CardTitle><CardDescription className="text-[12px]">So sánh với cùng kỳ năm trước (triệu ₫)</CardDescription></CardHeader>
        <CardContent className="h-[220px] px-2">
          <ResponsiveContainer width="100%" height="100%"><BarChart data={REVENUE_MONTHS} margin={{top:8,right:12,left:0,bottom:0}} barGap={3}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false}/><XAxis dataKey="month" tick={{fontSize:11,fill:'#64748B'}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:11,fill:'#64748B'}} axisLine={false} tickLine={false} width={44} tickFormatter={(v:number)=> v>=1e9?(v/1e9)+' tỷ':fmtNum(v/1e6)}/>
            <Tooltip content={<CustomTip fmt={(n:number)=>fmtVND(n)}/>} cursor={{fill:'#F8FAFC'}}/>
            <Legend iconSize={9} wrapperStyle={{fontSize:12}} formatter={(v:string)=>v}/>
            <Bar dataKey="revenue" name="Năm 2025" fill="#F96228" radius={[4,4,0,0]} maxBarSize={22}/>
            <Bar dataKey="prev" name="Năm 2024" fill="#CBD5E1" radius={[4,4,0,0]} maxBarSize={22}/>
          </BarChart></ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3 flex-row items-center justify-between space-y-0"><div><CardTitle className="text-[15px]">Top 5 đại lý</CardTitle><CardDescription className="text-[12px]">Theo SIM đã bán</CardDescription></div><button onClick={()=>nav('/dealers')} className="text-[12px] font-medium text-[#F96228] hover:underline flex items-center gap-1">Xem tất cả<ArrowRight className="w-3 h-3"/></button></CardHeader>
        <CardContent className="pt-0"><div className="space-y-3">
          {top5.map((d,i)=><div key={d.id} className="flex items-center gap-3 cursor-pointer group" onClick={()=>nav('/dealers')}>
            <span className={cnRank(i)}>{i+1}</span>
            <div className="min-w-0 flex-1"><p className="text-[13px] font-medium text-slate-800 truncate group-hover:text-[#E64A12]">{d.name}</p><p className="text-[11px] text-slate-500">{d.code} · {d.region}</p></div>
            <div className="text-right"><p className="text-[13px] font-semibold tabular-nums text-slate-900">{fmtNum(d.simsSold)}</p><p className="text-[11px] text-slate-400">SIM</p></div>
          </div>)}
          <div className="pt-2 border-t border-slate-100 flex justify-between text-[12px]"><span className="text-slate-500">5 đại lý dẫn đầu chiếm</span><span className="font-semibold tabular-nums">48,2% tổng sản lượng</span></div>
        </div></CardContent>
      </Card>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <Card className="xl:col-span-2">
        <CardHeader className="pb-3 flex-row items-center justify-between space-y-0"><div><CardTitle className="text-[15px]">Giao dịch gần đây</CardTitle><CardDescription className="text-[12px]">10 giao dịch mới nhất toàn hệ thống</CardDescription></div><button onClick={()=>nav('/transactions')} className="text-[12px] font-medium text-[#F96228] hover:underline flex items-center gap-1">Xem giao dịch<ArrowRight className="w-3 h-3"/></button></CardHeader>
        <CardContent className="pt-0 px-0">
          <div className="overflow-x-auto"><Table>
            <TableHeader><TableRow className="hover:bg-transparent border-slate-100"><TableHead className="pl-4 text-[12px]">Mã GD</TableHead><TableHead className="text-[12px]">Đại lý</TableHead><TableHead className="text-[12px]">Loại</TableHead><TableHead className="text-[12px] text-right">Số lượng</TableHead><TableHead className="text-[12px] text-right pr-4">Giá trị</TableHead><TableHead className="text-[12px] pr-4">Trạng thái</TableHead></TableRow></TableHeader>
            <TableBody>{TRANSACTIONS.slice(0,6).map(t=><TableRow key={t.id} className="border-slate-50"><TableCell className="pl-4 tabular-nums text-[13px] font-medium">{t.code}</TableCell><TableCell><p className="text-[13px] text-slate-800 max-w-[220px] truncate">{t.dealer}</p><p className="text-[11px] text-slate-400">{t.codeDealer} · {t.date}</p></TableCell><TableCell className="text-[13px]">{t.type}</TableCell><TableCell className="text-right tabular-nums">{t.type==='Nạp số dư'?'—':fmtNum(t.quantity)}</TableCell><TableCell className="text-right tabular-nums font-medium pr-4">{fmtVND(t.amount)}</TableCell><TableCell className="pr-4"><StatusBadge status={t.status}/></TableCell></TableRow>)}</TableBody>
          </Table></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-[15px]">Hoạt động vận hành</CardTitle><CardDescription className="text-[12px]">Sự kiện mới nhất trong 24 giờ</CardDescription></CardHeader>
        <CardContent className="pt-0"><div className="space-y-0">
          {ACTIVITIES.map((a,i)=><div key={a.id} className="flex gap-3 pb-4 relative">{i<ACTIVITIES.length-1&&<span className="absolute left-[15px] top-9 bottom-0 w-px bg-slate-100"/>}
            <span className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-slate-500 relative z-10">{(()=>{const I=actIcon[a.kind]||Info; return <I className="w-4 h-4"/>})()}</span>
            <div className="min-w-0"><p className="text-[13px] font-medium text-slate-800 leading-4">{a.title}</p><p className="text-[12px] text-slate-500 leading-4 mt-0.5">{a.desc}</p><p className="text-[11px] text-slate-400 mt-1">{a.user} · {a.time}</p></div>
          </div>)}
        </div></CardContent>
      </Card>
    </div>
  </div>;
}
function cnRank(i:number){ return 'w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 '+(i===0?'bg-[#FFF1E8] text-[#E64A12]':i<3?'bg-slate-100 text-slate-700':'bg-slate-50 text-slate-400'); }
