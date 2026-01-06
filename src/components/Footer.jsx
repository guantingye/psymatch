// src/components/Footer.jsx

import { CiMail, CiLock } from 'react-icons/ci';
import { HiOutlinePhone } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="mt-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* 關於我們 */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">關於 PsychMatch</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              專業的心理諮商媒合平台，致力於提供安全、便利的心理健康服務。
            </p>
          </div>

          {/* 快速連結 */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">快速連結</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="/therapists" className="hover:text-primary transition">找心理師</a></li>
              <li><a href="/assessment" className="hover:text-primary transition">量表推薦</a></li>
              <li><a href="/dashboard" className="hover:text-primary transition">心理師後台</a></li>
            </ul>
          </div>

          {/* 服務支援 */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">服務支援</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <HiOutlinePhone className="w-4 h-4" />
                1995 (24小時專線)
              </li>
              <li className="flex items-center gap-2">
                <CiMail className="w-4 h-4" />
                support@psychmatch.tw
              </li>
            </ul>
          </div>

          {/* 法律資訊 */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">法律資訊</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <CiLock className="w-4 h-4" />
                <a href="#" className="hover:text-primary transition">隱私權政策</a>
              </li>
              <li><a href="#" className="hover:text-primary transition">服務條款</a></li>
              <li><a href="#" className="hover:text-primary transition">心理師認證規範</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>
            © {new Date().getFullYear()} PsychMatch. 版權所有
          </div>
          <div className="flex items-center gap-2">
            <HiOutlinePhone className="w-4 h-4" />
            <span>緊急狀況請撥打 1995 或 110</span>
          </div>
        </div>
      </div>
    </footer>
  );
}