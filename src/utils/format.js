import dayjs from 'dayjs';
export const money = n => `NT$${Number(n).toLocaleString()}`;
export const dt = iso => dayjs(iso).format('MM/DD(ddd) HH:mm');
