import { useEffect, useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Store, Archive, ArrowLeftRight, BarChart3, Users, Settings, ChevronsLeft, ChevronsRight, Bell, Search, ChevronDown, Building2, Menu, X, LogOut, User, CreditCard, CheckCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toast } from 'sonner';
import { NOTIFICATIONS, DEALERS, SIMS } from '@/data/mock';
import type { NotificationItem } from '@/types';

const NAV = [
  {section:'Tổng quan'},
  {to:'/',label:'Tổng quan',icon:LayoutDashboard},
  {section:'Kinh doanh'},
  {to:'/dealers',label:'Quản lý đại lý',icon:Store},
  {to:'/sims',label:'Quản lý kho SIM',icon:Archive},
  {to:'/transactions',label:'Giao dịch',icon:ArrowLeftRight},
  {section:'Quản trị'},
  {to:'/reports',label:'Báo cáo',icon:BarChart3},
  {to:'/users',label:'Người dùng & phân quyền',icon:Users},
  {to:'/settings',label:'Cài đặt',icon:Settings},
];
const titles: Record<string,string> = {'/':'Tổng quan','/dealers':'Quản lý đại lý','/sims':'Quản lý kho SIM','/transactions':'Giao dịch','/reports':'Báo cáo','/users':'Người dùng và phân quyền','/settings':'Cài đặt'};
const orgs = ['Vietnamobile — Trụ sở chính','Vietnamobile — Chi nhánh Miền Bắc','Vietnamobile — Chi nhánh Miền Nam'];

export default function AppLayout(){
  const [collapsed,setCollapsed]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);
  const [org,setOrg]=useState(orgs[0]);
  const [notifs,setNotifs]=useState<NotificationItem[]>(NOTIFICATIONS);
  const [q,setQ]=useState(''); const [focus,setFocus]=useState(false);
  const loc=useLocation(); const nav=useNavigate();
  const title = titles[loc.pathname]||'Tổng quan';
  const unread = notifs.filter(n=>!n.read).length;
  useEffect(()=>{setMobileOpen(false)},[loc.pathname]);
  const results = useMemo(()=>{
    const s=q.trim().toLowerCase(); if(s.length<2) return {dealers:[],sims:[]};
    return {
      dealers: DEALERS.filter(d=>(d.name+d.code).toLowerCase().includes(s)).slice(0,4),
      sims: SIMS.filter(x=>(x.iccid+x.msisdn).toLowerCase().includes(s)).slice(0,4),
    };
  },[q]);
  const goSearch=(path:string,state:any)=>{ nav(path,{state}); setQ(''); setFocus(false); };

  const SidebarContent=(
    <div className="flex flex-col h-full">
      <div className={cn('flex items-center gap-2.5 px-4 h-16 border-b border-slate-200/70 shrink-0', collapsed&&'justify-center px-2')}>
        <div className="w-9 h-9 rounded-lg bg-[#F96228] text-white flex items-center justify-center font-bold text-[15px] shrink-0 shadow-sm">V</div>
        {!collapsed&&<div className="min-w-0"><p className="text-[13px] font-bold text-slate-900 leading-4 truncate">Vietnamobile</p><p className="text-[11px] text-slate-500 leading-4">B2B Portal · eSIM</p></div>}
      </div>
      <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {NAV.map((it:any,i)=>{
          if(it.section) return collapsed? <div key={i} className="h-px bg-slate-100 mx-2 my-3"/> : <p key={i} className="px-2.5 pt-4 pb-1.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">{it.section}</p>;
          const Icon=it.icon;
          return <NavLink key={it.to} to={it.to} end={it.to==='/'}
            className={({isActive})=>cn('flex items-center gap-2.5 rounded-md px-2.5 h-9 text-[13px] font-medium transition-colors', collapsed&&'justify-center px-0', isActive?'bg-[#FFF1E8] text-[#E64A12]':'text-slate-600 hover:bg-slate-50 hover:text-slate-900')}>
            <Icon className="w-[18px] h-[18px] shrink-0"/>{!collapsed&&<span className="truncate">{it.label}</span>}
          </NavLink>;
        })}
      </nav>
      <div className="p-3 border-t border-slate-200/70">
        {!collapsed&&<div className="rounded-lg bg-slate-50 border border-slate-100 p-3 mb-2"><p className="text-[11px] font-semibold text-slate-700">Mục tiêu tháng 8</p><div className="h-1.5 rounded-full bg-slate-200 mt-2 overflow-hidden"><div className="h-full w-[68%] bg-[#F96228] rounded-full"/></div><p className="text-[11px] text-slate-500 mt-1.5 tabular-nums">24.580 / 36.000 SIM kích hoạt</p></div>}
        <button onClick={()=>setCollapsed(!collapsed)} className="hidden lg:flex w-full items-center gap-2 text-[12px] text-slate-500 hover:text-slate-800 px-2 h-8 rounded-md hover:bg-slate-50">{collapsed?<ChevronsRight className="w-4 h-4 mx-auto"/>:<><ChevronsLeft className="w-4 h-4"/>Thu gọn sidebar</>}</button>
      </div>
    </div>
  );

  return <div className="min-h-screen bg-[#F8FAFC] text-slate-900" style={{fontFamily:'Inter,system-ui,sans-serif'}}>
    {/* Desktop sidebar */}
    <aside className={cn('hidden lg:flex flex-col fixed inset-y-0 left-0 bg-white border-r border-slate-200 z-30 transition-all', collapsed?'w-[68px]':'w-[248px]')}>{SidebarContent}</aside>
    {/* Mobile drawer */}
    {mobileOpen&&<div className="lg:hidden fixed inset-0 z-40"><div className="absolute inset-0 bg-slate-900/40" onClick={()=>setMobileOpen(false)}/><aside className="absolute inset-y-0 left-0 w-[264px] bg-white shadow-xl">{SidebarContent}</aside></div>}

    <div className={cn('transition-all', collapsed?'lg:pl-[68px]':'lg:pl-[248px]')}>
      <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-slate-200 flex items-center gap-3 px-4 lg:px-6">
        <button className="lg:hidden w-9 h-9 flex items-center justify-center rounded-md hover:bg-slate-50" onClick={()=>setMobileOpen(true)} aria-label="Mở menu"><Menu className="w-5 h-5"/></button>
        <nav className="hidden md:flex items-center gap-1.5 text-[13px] text-slate-500 shrink-0"><span>Trang chủ</span><span className="text-slate-300">/</span><span className="font-medium text-slate-900">{title}</span></nav>

        {/* Global search */}
        <div className="relative flex-1 max-w-md mx-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"/>
          <Input value={q} onChange={e=>setQ(e.target.value)} onFocus={()=>setFocus(true)} onBlur={()=>setTimeout(()=>setFocus(false),150)} placeholder="Tìm đại lý, mã DL, ICCID, số thuê bao…" className="pl-9 h-9 bg-slate-50 border-slate-200 rounded-md text-[13px] focus-visible:bg-white"/>
          {focus&&q.trim().length>=2&&<div className="absolute top-11 left-0 right-0 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden z-30">
            {results.dealers.length===0&&results.sims.length===0 ? <p className="px-3 py-3 text-[13px] text-slate-500">Không có kết quả cho “{q}”</p> : <>
              {results.dealers.length>0&&<><p className="px-3 pt-2.5 pb-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Đại lý</p>{results.dealers.map(d=><button key={d.id} onMouseDown={()=>goSearch('/dealers',{search:d.code})} className="w-full text-left px-3 py-2 hover:bg-slate-50 flex justify-between gap-2"><span className="text-[13px] font-medium text-slate-800 truncate">{d.name}</span><span className="text-[11px] text-slate-400 shrink-0">{d.code}</span></button>)}</>}
              {results.sims.length>0&&<><p className="px-3 pt-2 pb-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wide">SIM</p>{results.sims.map(s=><button key={s.id} onMouseDown={()=>goSearch('/sims',{search:s.iccid.slice(-6)})} className="w-full text-left px-3 py-2 hover:bg-slate-50 flex justify-between gap-2"><span className="text-[13px] text-slate-800 tabular-nums">{s.msisdn}</span><span className="text-[11px] text-slate-400 tabular-nums shrink-0">…{s.iccid.slice(-6)}</span></button>)}</>}
            </>}
          </div>}
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
          {/* Org selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild><button className="hidden xl:flex items-center gap-1.5 h-9 px-2.5 rounded-md hover:bg-slate-50 text-[13px] font-medium text-slate-700"><Building2 className="w-4 h-4 text-slate-400"/>{org.replace('Vietnamobile — ','')}<ChevronDown className="w-3.5 h-3.5 text-slate-400"/></button></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">{orgs.map(o=><DropdownMenuItem key={o} onClick={()=>{setOrg(o);toast.success('Đã chuyển tổ chức',{description:o});}}>{o}{o===org&&<span className="ml-auto text-[#F96228] text-xs font-semibold">Đang dùng</span>}</DropdownMenuItem>)}</DropdownMenuContent>
          </DropdownMenu>

          {/* Notifications */}
          <Popover>
            <PopoverTrigger asChild><button className="relative w-9 h-9 flex items-center justify-center rounded-md hover:bg-slate-50" aria-label="Thông báo"><Bell className="w-5 h-5 text-slate-600"/>{unread>0&&<span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-0.5 rounded-full bg-[#F96228] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">{unread}</span>}</button></PopoverTrigger>
            <PopoverContent align="end" className="w-[340px] p-0">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100"><p className="text-[13px] font-semibold">Thông báo</p><button onClick={()=>{setNotifs(notifs.map(n=>({...n,read:true})));toast.success('Đã đánh dấu tất cả đã đọc');}} className="text-[12px] text-[#F96228] font-medium flex items-center gap-1 hover:underline"><CheckCheck className="w-3.5 h-3.5"/>Đọc tất cả</button></div>
              <div className="max-h-[320px] overflow-y-auto">{notifs.map(n=><button key={n.id} onClick={()=>{setNotifs(notifs.map(x=>x.id===n.id?{...x,read:true}:x)); nav(n.kind==='warning'?'/sims':'/transactions');}} className="w-full text-left px-4 py-3 hover:bg-slate-50 border-b border-slate-50 flex gap-3"><span className={cn('mt-1.5 w-2 h-2 rounded-full shrink-0', n.read?'bg-slate-200': n.kind==='warning'?'bg-amber-500':n.kind==='success'?'bg-emerald-500':'bg-sky-500')}/><span className="min-w-0"><span className="block text-[13px] font-medium text-slate-800 leading-4">{n.title}</span><span className="block text-[12px] text-slate-500 mt-0.5 leading-4">{n.desc}</span><span className="block text-[11px] text-slate-400 mt-1">{n.time} trước</span></span></button>)}</div>
            </PopoverContent>
          </Popover>

          <DropdownMenu>
            <DropdownMenuTrigger asChild><button className="flex items-center gap-2 pl-1.5 pr-2 h-10 rounded-md hover:bg-slate-50">
              <Avatar className="w-8 h-8"><AvatarFallback className="bg-[#F96228] text-white text-[11px] font-bold">NT</AvatarFallback></Avatar>
              <span className="hidden md:block text-left leading-4"><span className="block text-[13px] font-medium text-slate-900">Nguyễn Thanh Tùng</span><span className="block text-[11px] text-slate-500">Quản trị viên hệ thống</span></span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block"/>
            </button></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel><p className="text-[13px]">Nguyễn Thanh Tùng</p><p className="text-[12px] font-normal text-slate-500">tung.nguyen@vietnamobile.vn</p></DropdownMenuLabel><DropdownMenuSeparator/>
              <DropdownMenuItem onClick={()=>toast.info('Hồ sơ cá nhân',{description:'Tính năng hồ sơ đang được hoàn thiện trong bản prototype.'})}><User className="w-4 h-4 mr-2"/>Hồ sơ cá nhân</DropdownMenuItem>
              <DropdownMenuItem onClick={()=>nav('/settings')}><CreditCard className="w-4 h-4 mr-2"/>Cài đặt tài khoản</DropdownMenuItem>
              <DropdownMenuSeparator/>
              <DropdownMenuItem className="text-red-600" onClick={()=>toast.success('Đã đăng xuất (mô phỏng)',{description:'Phiên làm việc đã kết thúc. Chào tạm biệt!'})}><LogOut className="w-4 h-4 mr-2"/>Đăng xuất</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <main className="p-4 lg:p-6 max-w-[1440px] mx-auto w-full"><Outlet/></main>
    </div>
  </div>;
}
