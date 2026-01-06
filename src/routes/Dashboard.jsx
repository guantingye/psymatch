// src/routes/Dashboard.jsx

import { useState } from 'react';
import { Card, Button, SectionTitle, Input, Badge, Modal } from '../components/UI';
import { useFormValidation, validators } from '../hooks/useFormValidation';
import { showToast } from '../components/ToastProvider';
import { motion } from 'framer-motion';
import { CiSaveDown2, CiCalendar, CiTrash, CiCircleCheck } from 'react-icons/ci';
import { HiOutlinePlus } from 'react-icons/hi';

export default function Dashboard() {
  const [profile, setProfile] = useState({
    name: '林佳宜 諮商心理師',
    headline: 'CBT / 焦慮與睡眠議題',
    approaches: 'CBT, ACT',
    specialties: '焦慮, 失眠, 職場壓力',
    bio: '專長於焦慮與睡眠議題，採整合式認知行為取向，重視個案的主體性與合作關係。'
  });

  const [slots, setSlots] = useState([
    { start: '2025-10-20T19:00', end: '2025-10-20T19:50' },
    { start: '2025-10-21T20:00', end: '2025-10-21T20:50' }
  ]);

  const [showSlotModal, setShowSlotModal] = useState(false);

  const {
    values: slotValues,
    errors: slotErrors,
    handleChange: handleSlotChange,
    handleBlur,
    handleSubmit: handleSlotSubmit,
    reset: resetSlot
  } = useFormValidation(
    { start: '', end: '' },
    {
      start: [validators.required('請選擇開始時間')],
      end: [
        validators.required('請選擇結束時間'),
        (value, values) => {
          if (value && values.start && new Date(value) <= new Date(values.start)) {
            return '結束時間必須晚於開始時間';
          }
          return '';
        }
      ]
    }
  );

  const handleSaveProfile = () => {
    if (!profile.name || !profile.headline) {
      showToast.error('請填寫姓名和專業簡介');
      return;
    }
    showToast.success('檔案已儲存');
  };

  const handleAddSlot = handleSlotSubmit((values) => {
    setSlots([...slots, values]);
    showToast.success('時段已新增');
    setShowSlotModal(false);
    resetSlot();
  });

  const handleDeleteSlot = (index) => {
    setSlots(slots.filter((_, i) => i !== index));
    showToast.success('時段已刪除');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      {/* 個人檔案 */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <SectionTitle className="mb-0">我的檔案</SectionTitle>
          <Badge variant="success" dot>
            <CiCircleCheck className="w-4 h-4 inline mr-1" />
            已認證
          </Badge>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <Input
            label="姓名"
            value={profile.name}
            onChange={e => setProfile({ ...profile, name: e.target.value })}
            placeholder="例：林佳宜 諮商心理師"
          />

          <Input
            label="專業簡介"
            value={profile.headline}
            onChange={e => setProfile({ ...profile, headline: e.target.value })}
            placeholder="例：CBT / 焦慮與睡眠議題"
          />

          <Input
            label="治療取向"
            value={profile.approaches}
            onChange={e => setProfile({ ...profile, approaches: e.target.value })}
            placeholder="例：CBT, ACT"
          />

          <Input
            label="專長議題"
            value={profile.specialties}
            onChange={e => setProfile({ ...profile, specialties: e.target.value })}
            placeholder="例：焦慮, 失眠, 職場壓力"
          />

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              個人簡介
            </label>
            <textarea
              className="w-full border border-gray-300 rounded-xl p-4 min-h-[140px] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              value={profile.bio}
              onChange={e => setProfile({ ...profile, bio: e.target.value })}
              placeholder="介紹您的專業背景、治療風格、服務理念..."
            />
          </div>
        </div>

        <Button onClick={handleSaveProfile} className="mt-6">
          <CiSaveDown2 className="w-5 h-5" />
          儲存檔案
        </Button>
      </Card>

      {/* 時段管理 */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <SectionTitle className="mb-0">可預約時段</SectionTitle>
          <Button size="sm" onClick={() => setShowSlotModal(true)}>
            <HiOutlinePlus className="w-5 h-5" />
            新增時段
          </Button>
        </div>

        {slots.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <CiCalendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium">尚未新增任何時段</p>
            <p className="text-sm mt-1">點擊上方按鈕開始新增可預約時段</p>
          </div>
        ) : (
          <div className="space-y-3">
            {slots.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                    <CiCalendar className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {new Date(s.start).toLocaleDateString('zh-TW', {
                        month: 'long',
                        day: 'numeric',
                        weekday: 'short'
                      })}
                    </div>
                    <div className="text-sm text-gray-600">
                      {new Date(s.start).toLocaleTimeString('zh-TW', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                      {' - '}
                      {new Date(s.end).toLocaleTimeString('zh-TW', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDeleteSlot(i)}
                >
                  <CiTrash className="w-5 h-5" />
                  刪除
                </Button>
              </motion.div>
            ))}
          </div>
        )}
      </Card>

      {/* 新增時段 Modal */}
      <Modal
        isOpen={showSlotModal}
        onClose={() => {
          setShowSlotModal(false);
          resetSlot();
        }}
        title="新增可預約時段"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => {
                setShowSlotModal(false);
                resetSlot();
              }}
            >
              取消
            </Button>
            <Button onClick={handleAddSlot}>
              <HiOutlinePlus className="w-5 h-5" />
              確認新增
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddSlot} className="space-y-5">
          <Input
            type="datetime-local"
            label="開始時間"
            value={slotValues.start}
            onChange={e => handleSlotChange('start', e.target.value)}
            onBlur={() => handleBlur('start')}
            error={slotErrors.start}
          />

          <Input
            type="datetime-local"
            label="結束時間"
            value={slotValues.end}
            onChange={e => handleSlotChange('end', e.target.value)}
            onBlur={() => handleBlur('end')}
            error={slotErrors.end}
          />

          <div className="p-4 bg-blue-50 rounded-xl text-sm text-blue-700 flex items-start gap-2">
            <CiCalendar className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>建議每個時段為 50 分鐘</span>
          </div>
        </form>
      </Modal>
    </div>
  );
}