import type { Dealer, Sim, SimStatus, Transaction, Activity, NotificationItem } from '@/types';

export const DEALERS: Dealer[] = [
 ['DL001','Công ty TNHH TM Dịch vụ Viễn thông Hà Nội','Miền Bắc','Hà Nội','Nguyễn Văn An','0983 214 567','an.nguyen@hanoitelecom.vn','128 Trần Hưng Đạo, Hai Bà Trưng, Hà Nội',18420,345000000,'active','2022-03-14','0101847256'],
 ['DL002','Cửa hàng VietPhone Sài Gòn','Miền Nam','TP. Hồ Chí Minh','Trần Thị Mai','0912 884 102','mai.tran@vietphone.vn','45 Nguyễn Huệ, Quận 1, TP.HCM',16205,289500000,'active','2021-11-02','0312458912'],
 ['DL003','Đại lý Mobile Đà Nẵng','Miền Trung','Đà Nẵng','Lê Hoàng Nam','0905 672 331','nam.le@mobile_dn.vn','19 Lê Duẩn, Hải Châu, Đà Nẵng',9870,156000000,'active','2022-07-21','0401784523'],
 ['DL004','Hệ thống bán lẻ FMobile Hải Phòng','Miền Bắc','Hải Phòng','Phạm Quốc Bảo','0934 521 876','bao.pham@fmobile.vn','67 Điện Biên Phủ, Ngô Quyền, Hải Phòng',8420,132800000,'active','2023-01-08','0201478523'],
 ['DL005','Công ty CP Truyền thông Số Cần Thơ','Miền Nam','Cần Thơ','Vũ Thu Hằng','0917 309 254','hang.vu@soct.vn','12 Cách Mạng Tháng 8, Ninh Kiều, Cần Thơ',7630,118400000,'active','2022-05-17','1801452369'],
 ['DL006','Trung tâm SIM số Thanh Hóa','Miền Bắc','Thanh Hóa','Đinh Văn Đức','0946 118 790','duc.dinh@simth.vn','88 Lê Lợi, TP. Thanh Hóa',5210,76400000,'active','2023-04-11','2801458963'],
 ['DL007','Viễn thông miền Tây - Sóc Trăng','Miền Nam','Sóc Trăng','Huỳnh Ngọc Lan','0901 452 678','lan.huynh@vtmt.vn','34 Trần Hưng Đạo, TP. Sóc Trăng',4890,68900000,'active','2022-09-30','2201475632'],
 ['DL008','Đại lý Khánh Hòa Mobile','Miền Trung','Khánh Hòa','Nguyễn Khánh Linh','0938 764 120','linh.nguyen@khanhmobile.vn','52 Quang Trung, Nha Trang, Khánh Hòa',6920,95400000,'active','2021-12-19','4201236985'],
 ['DL009','Siêu thị điện thoại Huế','Miền Trung','Thừa Thiên Huế','Hoàng Minh Tuấn','0915 223 447','tuan.hoang@huephone.vn','101 Phan Chu Trinh, Huế',4120,58100000,'active','2023-02-14','3301478520'],
 ['DL010','Công ty TNHH 5G Bắc Giang','Miền Bắc','Bắc Giang','Ngô Thanh Sơn','0972 518 934','son.ngo@5gbg.vn','76 Hùng Vương, TP. Bắc Giang',3380,47200000,'active','2023-08-05','2401896325'],
 ['DL011','Đại lý SIM Quảng Ninh','Miền Bắc','Quảng Ninh','Bùi Thị Hoa','0904 671 285','hoa.bui@simqn.vn','23 Hạ Long, TP. Hạ Long',5980,81900000,'active','2022-06-27','2200147852'],
 ['DL012','Thế giới di động số Bình Dương','Miền Nam','Bình Dương','Đỗ Văn Phúc','0932 847 561','phuc.do@tgdd-so.vn','45 Đại lộ Bình Dương, Thủ Dầu Một',7140,102500000,'active','2022-02-10','3701254863'],
 ['DL013','Cửa hàng Viễn thông Nghệ An','Miền Bắc','Nghệ An','Trần Đức Anh','0967 312 408','anh.tran@vtna.vn','18 Quang Trung, TP. Vinh',4650,62300000,'active','2023-03-22','2901478523'],
 ['DL014','Mobile Center Lâm Đồng','Miền Trung','Lâm Đồng','Lý Thị Hồng','0913 956 720','hong.ly@mcenter.vn','39 Phan Đình Phùng, Đà Lạt',2870,39800000,'inactive','2020-10-15','5801478963'],
 ['DL015','Đại lý eSIM Online Miền Nam','Miền Nam','TP. Hồ Chí Minh','Phạm Minh Khôi','0948 203 619','khoi.pham@esimvn.vn','Tòa nhà Saigon Centre, Quận 5, TP.HCM',12840,198600000,'active','2023-06-01','0314789652'],
 ['DL016','Công ty CP SIM Quốc Tế Việt','Miền Bắc','Hà Nội','Vương Hải Yến','0986 451 273','yen.vuong@simquocte.vn','29 Láng Hạ, Đống Đa, Hà Nội',9340,141200000,'active','2021-08-23','0102458963'],
 ['DL017','Chuỗi cửa hàng PhoneHub Thái Nguyên','Miền Bắc','Thái Nguyên','Nguyễn Xuân Trường','0919 685 342','truong.nguyen@phonehub.vn','57 Hoàng Văn Thụ, TP. Thái Nguyên',3960,52700000,'pending','2024-11-18','4601478523'],
 ['DL018','Đại lý viễn thông Bình Định','Miền Trung','Bình Định','Trần Quốc Huy','0907 234 891','huy.tran@vttbd.vn','22 Nguyễn Tất Thành, Quy Nhơn',3240,44600000,'active','2022-12-05','4101478963'],
 ['DL019','SIM Store Đồng Nai','Miền Nam','Đồng Nai','Lê Thu Thảo','0936 518 024','thao.le@simstore.vn','81 Phạm Văn Thuận, Biên Hòa',5420,73800000,'active','2023-05-19','3601478520'],
 ['DL020','Trung tâm phân phối SIM Hải Dương','Miền Bắc','Hải Dương','Đặng Văn Thành','0975 861 304','thanh.dang@simhd.vn','44 Thống Nhất, TP. Hải Dương',2890,38100000,'active','2023-09-12','3001478963'],
 ['DL021','Đại lý Mobile Quảng Nam','Miền Trung','Quảng Nam','Hồ Thị Mỹ','0909 347 652','my.ho@tmdtqn.vn','16 Hùng Vương, Tam Kỳ',2450,32400000,'inactive','2021-04-28','5101478523'],
 ['DL022','Viễn thông Hà Tĩnh','Miền Bắc','Hà Tĩnh','Phan Văn Dũng','0942 719 580','dung.phan@vtht.vn','35 Trần Phú, TP. Hà Tĩnh',3120,41500000,'active','2022-10-08','2801789652'],
 ['DL023','Cửa hàng SIM số Vũng Tàu','Miền Nam','Bà Rịa - Vũng Tàu','Nguyễn Phương Anh','0918 402 937','anh.nguyen@simvt.vn','67 Ba Cu, TP. Vũng Tàu',4780,65200000,'active','2022-01-25','3501478963'],
 ['DL024','Đại lý phân phối SIM Đắk Lắk','Miền Trung','Đắk Lắk','Y Hoan Niê','0935 126 748','hoan.ni@dlk-sim.vn','48 Lê Thánh Tông, Buôn Ma Thuột',2210,29800000,'pending','2024-10-03','6001478523'],
 ['DL025','Hệ thống TMQ Mobile Vĩnh Phúc','Miền Bắc','Vĩnh Phúc','Trịnh Quốc Việt','0987 653 219','viet.trinh@tmqmobile.vn','29 Mê Linh, Vĩnh Yên',3670,48900000,'active','2023-07-16','2501478963'],
 ['DL026','Đại lý eSIM du lịch Đà Lạt','Miền Trung','Lâm Đồng','Bùi Khánh Vy','0906 284 715','vy.bui@dulich-esim.vn','12 Hồ Tùng Mậu, Đà Lạt',1890,27600000,'active','2024-02-29','5801896325'],
 ['DL027','Công ty TNHH Số Hóa An Giang','Miền Nam','An Giang','Châu Văn Sang','0947 539 162','sang.chau@sohoaag.vn','93 Thoại Ngọc Hầu, Long Xuyên',2640,34700000,'inactive','2020-12-11','1601478523'],
 ['DL028','Đại lý SIM Hưng Yên','Miền Bắc','Hưng Yên','Nguyễn Trọng Nghĩa','0914 827 396','nghia.nguyen@simhy.vn','51 Trưng Trắc, TP. Hưng Yên',2980,41200000,'pending','2024-12-01','2701478963'],
].map(([code,name,region,province,contactName,phone,email,address,simsSold,balance,status,joinedDate,taxCode]: any)=>({id:code,code,name,region,province,contactName,phone,email,address,simsSold,balance,status,joinedDate,taxCode}));

const batches = ['LO-2025-084','LO-2025-091','LO-2025-102','LO-2025-110','LO-2024-326','LO-2024-340'];
function genSims(): Sim[] {
  const out: Sim[] = [];
  const prefixes = ['0898','0899','0778','0798','0888','0869'];
  for (let i=0;i<64;i++){
    const type = i%3===0 ? 'esim' : 'physical';
    const status: SimStatus = i%7===0 ? 'locked' : i%3===0 ? 'activated' : i%2===0 ? (i%5===0?'in_stock':'allocated') : 'in_stock';
    const d = DEALERS[i % DEALERS.length];
    out.push({
      id: `sim-${i+1}`,
      iccid: `8901460${String(250800000+i*137).padStart(12,'0')}`,
      msisdn: prefixes[i%prefixes.length] + String(2000000 + i*7919).padStart(7,'0'),
      type, batch: batches[i%batches.length],
      dealerId: status==='in_stock' ? null : d.id,
      status,
      importedDate: `2025-${String((i%9)+1).padStart(2,'0')}-${String((i%27)+1).padStart(2,'0')}`,
      activatedDate: status==='activated' ? `2025-0${(i%8)+1}-${String((i%27)+1).padStart(2,'0')}` : undefined,
    });
  }
  return out;
}
export const SIMS: Sim[] = genSims();

export const TRANSACTIONS: Transaction[] = [
 ['GD-2025-1842','eSIM','VietPhone Sài Gòn','DL002',120, 84000000,'2025-08-04 09:24','Hoàn thành'],
 ['GD-2025-1841','SIM vật lý','ĐL Mobile Đà Nẵng','DL003',85, 42500000,'2025-08-04 08:51','Hoàn thành'],
 ['GD-2025-1840','Nạp số dư','TM Dịch vụ Hà Nội','DL001',1, 300000000,'2025-08-03 16:32','Hoàn thành'],
 ['GD-2025-1839','eSIM','Phân phối SIM Hải Dương','DL020',340, 238000000,'2025-08-03 14:07','Đang xử lý'],
 ['GD-2025-1838','SIM vật lý','SIM Store Đồng Nai','DL019',60, 30000000,'2025-08-03 11:18','Hoàn thành'],
 ['GD-2025-1837','eSIM','eSIM Online Miền Nam','DL015',250, 175000000,'2025-08-02 15:44','Hoàn thành'],
 ['GD-2025-1836','SIM vật lý','Đại lý SIM Quảng Ninh','DL011',45, 22500000,'2025-08-02 10:02','Hoàn thành'],
 ['GD-2025-1835','Nạp số dư','Mobile Center Lâm Đồng','DL014',1, 75000000,'2025-08-01 13:20','Thất bại'],
 ['GD-2025-1834','eSIM','SIM Quốc Tế Việt','DL016',180, 126000000,'2025-08-01 09:15','Hoàn thành'],
 ['GD-2025-1833','SIM vật lý','Viễn thông Nghệ An','DL013',95, 47500000,'2025-07-31 17:38','Hoàn thành'],
].map(([code,type,dealer,codeDealer,quantity,amount,date,status]:any)=>({id:code,code,type,dealer,codeDealer,quantity,amount,date,status}));

export const ACTIVITIES: Activity[] = [
 {id:'a1',kind:'sim',title:'Kích hoạt 120 eSIM',desc:'Đại lý VietPhone Sài Gòn (DL002) đã kích hoạt lô eSIM LO-2025-102',time:'12 phút trước',user:'Trần Thị Mai'},
 {id:'a2',kind:'revenue',title:'Nạp số dư 300.000.000 ₫',desc:'DL001 — TM Dịch vụ Viễn thông Hà Nội đã nạp số dư qua chuyển khoản',time:'48 phút trước',user:'Nguyễn Văn An'},
 {id:'a3',kind:'dealer',title:'Đại lý mới chờ duyệt',desc:'DL028 — Đại lý SIM Hưng Yên gửi hồ sơ đăng ký, đang chờ xét duyệt',time:'2 giờ trước',user:'Hệ thống'},
 {id:'a4',kind:'alert',title:'Tồn kho thấp tại Miền Trung',desc:'Khu vực Miền Trung còn 412 SIM trong kho, dưới ngưỡng cảnh báo 500',time:'3 giờ trước',user:'Hệ thống kho'},
 {id:'a5',kind:'sim',title:'Nhập kho 2.000 SIM vật lý',desc:'Lô LO-2025-110 đã nhập kho tổng, kiểm đếm đạt 100%',time:'5 giờ trước',user:'Lê Hoàng Nam'},
 {id:'a6',kind:'system',title:'Khóa 14 SIM bất thường',desc:'Hệ thống tự động khóa 14 SIM có dấu hiệu kích hoạt trùng lặp',time:'Hôm qua',user:'Bộ phận kiểm soát'},
];

export const NOTIFICATIONS: NotificationItem[] = [
 {id:'n1',kind:'warning',title:'Tồn kho Miền Trung dưới ngưỡng',desc:'Còn 412 SIM, đề xuất điều chuyển từ kho tổng',time:'12 phút',read:false},
 {id:'n2',kind:'info',title:'3 hồ sơ đại lý chờ duyệt',desc:'DL017, DL024, DL028 đang chờ xác minh giấy phép',time:'1 giờ',read:false},
 {id:'n3',kind:'success',title:'Nhập kho LO-2025-110 thành công',desc:'2.000 SIM vật lý đã sẵn sàng phân bổ',time:'5 giờ',read:false},
 {id:'n4',kind:'info',title:'Báo cáo tháng 7 đã sẵn sàng',desc:'Doanh thu đạt 2,45 tỷ ₫, tăng 12,4% so với tháng trước',time:'Hôm qua',read:true},
];

export const TREND_30 = Array.from({length:30},(_,i)=>{
  const d = new Date(2025,7,4); d.setDate(d.getDate()-(29-i));
  const base = 620 + Math.sin(i/4)*120 + (i%7===0?-180:0) + i*9;
  const act = Math.round(base + (i*37)%140);
  return { date: `${d.getDate()}/${d.getMonth()+1}`, activations: act, revenue: act*72000 + Math.round(((i*53)%400)*100000) };
});
export const REVENUE_MONTHS = ['T3','T4','T5','T6','T7','T8'].map((m,i)=>({ month:m, revenue:[1680,1840,1965,2140,2450,1890][i]*1000000, prev:[1520,1680,1740,1910,2140,2210][i]*1000000 }));
export const dealerById = (id: string|null) => DEALERS.find(d=>d.id===id);
export const dealerLabel = (id: string|null) => { const d=dealerById(id); return d ? `${d.code} — ${d.name}` : '— Chưa phân bổ —'; };
