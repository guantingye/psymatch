// src/routes/TherapistDetail.jsx

import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { therapists } from '../data/mockTherapists.js';
import { Card, Tag, Button, SectionTitle, Modal, Badge } from '../components/UI';
import ScheduleGrid from '../components/ScheduleGrid.jsx';
import { showToast } from '../components/ToastProvider';
import { motion } from 'framer-motion';
import { CiCalendar, CiLocationOn, CiStar, CiClock2 } from 'react-icons/ci';
import { HiOutlineChatAlt2, HiOutlineCheckCircle } from 'react-icons/hi';

export default function TherapistDetail() {
  const { id } = useParams();
  const t = therapists.find(x => x.id === id) || therapists[0];
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const handlePickSlot = (slot) => {
    setSelectedSlot(slot);
    setShowBookingModal(true);
  };

  const confirmBooking = () => {
    showToast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: '送出預約請求中...',
        success: `已向 ${t.name} 送出預約請求！`,
        error: '預約失敗，請稍後再試'
      }
    );
    setShowBookingModal(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-[340px,1fr] gap-8">
      {/* 左側：心理師卡片 */}
      <div className="space-y-6">
        <Card>
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            src={t.avatar}
            alt={t.name}
            className="w-full aspect-square rounded-xl object-cover mb-4"
          />

          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{t.name}</h1>
                <Badge variant="success" dot>在線</Badge>
              </div>
              <p className="text-gray-600">{t.headline}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {t.approaches.map(a => (
                <Tag key={a} variant="primary">{a}</Tag>
              ))}
              {t.specialties.map(s => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>

            <div className="pt-4 border-t space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 flex items-center gap-2">
                  <CiClock2 className="w-4 h-4" />
                  執業年資
                </span>
                <span className="font-semibold text-gray-900">{t.years} 年</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 flex items-center gap-2">
                  <CiLocationOn className="w-4 h-4" />
                  諮商模式
                </span>
                <span className="font-semibold text-gray-900">{t.online ? '線上' : '實體'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">費用範圍</span>
                <span className="font-semibold text-gray-900">
                  NT${t.feeMin.toLocaleString()} - {t.feeMax.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 flex items-center gap-2">
                  <CiStar className="w-4 h-4" />
                  評分
                </span>
                <span className="font-semibold text-gray-900 flex items-center gap-1">
                  ★ {t.rating}
                </span>
              </div>
            </div>

            <Button className="w-full" onClick={() => showToast.info('訊息功能開發中')}>
              <HiOutlineChatAlt2 className="w-5 h-5" />
              傳送訊息
            </Button>
          </div>
        </Card>

        {/* 快速資訊 */}
        <Card>
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <HiOutlineCheckCircle className="w-5 h-5 text-primary" />
            專業認證
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              諮商心理師證書
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              完成督導時數
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              持續進修認證
            </li>
          </ul>
        </Card>
      </div>

      {/* 右側：詳細資訊 */}
      <div className="space-y-8">
        {/* 專業介紹 */}
        <Card>
          <SectionTitle>專業介紹</SectionTitle>
          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
            {t.bio.split('\n').map((paragraph, i) => (
              <p key={i} className="mb-4">{paragraph}</p>
            ))}
          </div>
        </Card>

        {/* 可預約時段 */}
        <div>
          <SectionTitle className="flex items-center gap-2">
            <CiCalendar className="w-7 h-7" />
            可預約時段
          </SectionTitle>
          <ScheduleGrid slots={t.slots} onPick={handlePickSlot} />
        </div>

        {/* 評價區塊 */}
        <Card>
          <SectionTitle className="flex items-center gap-2">
            <CiStar className="w-7 h-7" />
            個案評價
          </SectionTitle>
          <div className="text-center py-12 text-gray-500">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <HiOutlineChatAlt2 className="w-8 h-8 text-gray-300" />
            </div>
            <p className="text-lg font-medium">尚無評價</p>
            <p className="text-sm mt-1">完成諮商後可以留下您的評價</p>
          </div>
        </Card>
      </div>

      {/* 預約確認 Modal */}
      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title="確認預約"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowBookingModal(false)}>
              取消
            </Button>
            <Button onClick={confirmBooking}>
              <HiOutlineCheckCircle className="w-5 h-5" />
              確認預約
            </Button>
          </>
        }
      >
        {selectedSlot && (
          <div className="space-y-5">
            <div className="p-5 bg-gradient-to-br from-primary/10 to-primaryLight/20 rounded-xl">
              <div className="font-bold text-lg mb-3 text-gray-900">{t.name}</div>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <CiCalendar className="w-5 h-5 text-primary" />
                  {new Date(selectedSlot.start).toLocaleDateString('zh-TW', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    weekday: 'long'
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <CiClock2 className="w-5 h-5 text-primary" />
                  {new Date(selectedSlot.start).toLocaleTimeString('zh-TW', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })} - {new Date(selectedSlot.end).toLocaleTimeString('zh-TW', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
                <div className="flex items-center gap-2 font-semibold text-gray-900">
                  💰 NT${t.feeMin.toLocaleString()} - {t.feeMax.toLocaleString()}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                備註（選填）
              </label>
              <textarea
                className="w-full border border-gray-300 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                rows="4"
                placeholder="您可以在這裡說明諮商需求或想要討論的議題..."
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}