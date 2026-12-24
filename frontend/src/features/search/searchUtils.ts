// Chuẩn hoá từ khóa tìm kiếm: dùng chung cho thunk, slice và selector
// để key cache luôn khớp nhau.
export const normalizeQuery = (q: string) => q.trim().toLowerCase();
