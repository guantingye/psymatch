import { createClient } from '@supabase/supabase-js';

// 環境變數（Vite 以 VITE_ 開頭）
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = (url && key) ? createClient(url, key) : null;

// 小幫手：若未設定 Supabase，先用 mock
export const useOrMock = async (fn, fallback) => {
  try {
    if (!supabase) return fallback();
    return await fn();
  } catch {
    return fallback();
  }
};
