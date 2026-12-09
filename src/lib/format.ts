export const fmtNum = (n: number) => n.toLocaleString('vi-VN');
export const fmtVND = (n: number) => n.toLocaleString('vi-VN') + ' ₫';
export const fmtVNDShort = (n: number) => {
  if (n >= 1e9) return (n/1e9).toLocaleString('vi-VN',{maximumFractionDigits:2}) + ' tỷ ₫';
  if (n >= 1e6) return (n/1e6).toLocaleString('vi-VN',{maximumFractionDigits:0}) + ' tr ₫';
  return fmtVND(n);
};
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('vi-VN');
export const initials = (name: string) => name.split(' ').filter(Boolean).slice(-2).map(x=>x[0]).join('').toUpperCase();
export function downloadCSV(filename: string, headers: string[], rows: (string|number)[][]) {
  const esc = (v: string|number) => `"${String(v).replace(/"/g,'""')}"`;
  const csv = '\uFEFF' + [headers.map(esc).join(','), ...rows.map(r=>r.map(esc).join(','))].join('\n');
  const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
  const a = document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
}
export const delay = (ms=400)=> new Promise(r=>setTimeout(r,ms));
