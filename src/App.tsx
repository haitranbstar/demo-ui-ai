import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import AppLayout from '@/components/layout/AppLayout';
import Dashboard from '@/pages/Dashboard';
import Dealers from '@/pages/Dealers';
import Sims from '@/pages/Sims';
import ComingSoon from '@/pages/ComingSoon';

export default function App(){
  return <>
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout/>}>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/dealers" element={<Dealers/>}/>
          <Route path="/sims" element={<Sims/>}/>
          <Route path="/transactions" element={<ComingSoon title="Giao dịch" desc="Lịch sử giao dịch nạp số dư, phân bổ và kích hoạt SIM."/>}/>
          <Route path="/reports" element={<ComingSoon title="Báo cáo" desc="Báo cáo doanh thu, sản lượng và tồn kho theo kỳ."/>}/>
          <Route path="/users" element={<ComingSoon title="Người dùng & phân quyền" desc="Quản lý tài khoản nhân viên và phân quyền truy cập hệ thống."/>}/>
          <Route path="/settings" element={<ComingSoon title="Cài đặt" desc="Cấu hình tổ chức, ngưỡng cảnh báo kho và thông báo."/>}/>
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
    <Toaster position="top-right" toastOptions={{style:{fontSize:'13px'}}} richColors closeButton/>
  </>;
}
