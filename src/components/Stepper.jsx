// src/components/Stepper.jsx

import { useState } from 'react';
import { Button, Card, Tag, Input, Select } from './UI';
import { motion, AnimatePresence } from 'framer-motion';
import { showToast } from './ToastProvider';
import { CiSettings, CiCircleList, CiStethoscope, CiCalendar } from 'react-icons/ci';
import { HiOutlineCheckCircle, HiOutlineLightBulb } from 'react-icons/hi';

const steps = [
  { title: '基本偏好', icon: CiSettings },
  { title: '議題自評', icon: CiCircleList },
  { title: '取向偏好', icon: CiStethoscope },
  { title: '時段偏好', icon: CiCalendar }
];

export default function Stepper({ onFinish }) {
  const [i, setI] = useState(0);
  const [form, setForm] = useState({
    mode: 'online', 
    budget: 2000, 
    topics: { '焦慮': 4, '睡眠': 2, '關係': 3 },
    approach: '', 
    schedule: 'weekday-night'
  });

  const next = () => {
    if (i === 0 && form.budget < 1000) {
      showToast.error('預算至少需要 NT$1,000');
      return;
    }
    setI(x => Math.min(x + 1, steps.length - 1));
  };

  const prev = () => setI(x => Math.max(x - 1, 0));
  
  const submit = () => {
    const toastId = showToast.loading('分析您的需求中...');
    setTimeout(() => {
      onFinish?.(form);
      showToast.success('已找到最適合您的心理師！');
    }, 1500);
  };

  const progress = ((i + 1) / steps.length) * 100;

  return (
    <Card className="sticky top-20">
      {/* 進度條 */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-gray-700">
            步驟 {i + 1} / {steps.length}
          </span>
          <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* 步驟指示器 */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, idx) => (
          <div key={s.title} className="flex items-center flex-1">
            <motion.div 
              className={`
                w-11 h-11 rounded-xl flex items-center justify-center text-lg
                transition-all duration-300
                ${idx <= i 
                  ? 'bg-primary text-white shadow-lg scale-110' 
                  : 'bg-gray-100 text-gray-400'
                }
              `}
              whileHover={{ scale: idx <= i ? 1.15 : 1.05 }}
            >
              {idx < i ? (
                <HiOutlineCheckCircle className="w-6 h-6" />
              ) : (
                <s.icon className="w-6 h-6" />
              )}
            </motion.div>
            {idx < steps.length - 1 && (
              <div className={`
                flex-1 h-1 mx-2 rounded-full transition-all
                ${idx < i ? 'bg-primary' : 'bg-gray-200'}
              `} />
            )}
          </div>
        ))}
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{steps[i].title}</h3>
        <p className="text-sm text-gray-600">
          {i === 0 && '設定您的基本諮商偏好'}
          {i === 1 && '評估您目前關注的議題'}
          {i === 2 && '選擇您偏好的治療取向'}
          {i === 3 && '告訴我們您方便的時段'}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {/* 步驟 1: 基本偏好 */}
          {i === 0 && (
            <>
              <Select 
                label="偏好模式" 
                value={form.mode} 
                onChange={e => setForm({ ...form, mode: e.target.value })}
              >
                <option value="online">線上諮商（視訊）</option>
                <option value="inperson">實體諮商（面對面）</option>
              </Select>

              <Input
                type="number"
                label="預算（每 50 分鐘上限）"
                value={form.budget}
                onChange={e => setForm({ ...form, budget: Number(e.target.value) })}
                min="1000"
                step="100"
              />
              <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-xl text-sm text-blue-700">
                <HiOutlineLightBulb className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>建議預算範圍：NT$1,800 ~ NT$3,000</span>
              </div>
            </>
          )}

          {/* 步驟 2: 議題自評 */}
          {i === 1 && (
            <div className="space-y-5">
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <CiCircleList className="w-5 h-5" />
                請評估以下議題對您的重要程度（1=不重要，7=非常重要）
              </p>
              {Object.entries(form.topics).map(([k, v]) => (
                <div key={k} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-gray-800">{k}</label>
                    <Tag variant={v >= 5 ? 'error' : v >= 4 ? 'warning' : 'default'}>
                      {v} / 7
                    </Tag>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="7" 
                    value={v}
                    onChange={e => setForm({ 
                      ...form, 
                      topics: { ...form.topics, [k]: Number(e.target.value) }
                    })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>不重要</span>
                    <span>非常重要</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 步驟 3: 取向偏好 */}
          {i === 2 && (
            <div className="space-y-4">
              <Select 
                label="偏好取向" 
                value={form.approach} 
                onChange={e => setForm({ ...form, approach: e.target.value })}
              >
                <option value="">不限（讓系統推薦）</option>
                <option value="CBT">認知行為治療 (CBT)</option>
                <option value="ACT">接納與承諾治療 (ACT)</option>
                <option value="Humanistic">人本取向</option>
                <option value="Psychodynamic">精神分析取向</option>
              </Select>
              <div className="flex items-start gap-2 p-4 bg-blue-50 rounded-xl text-sm text-blue-700">
                <HiOutlineLightBulb className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>不確定選什麼？選擇「不限」讓系統根據您的需求推薦最適合的取向</span>
              </div>
            </div>
          )}

          {/* 步驟 4: 時段偏好 */}
          {i === 3 && (
            <Select 
              label="時段偏好" 
              value={form.schedule} 
              onChange={e => setForm({ ...form, schedule: e.target.value })}
            >
              <option value="weekday-morning">平日上午 (09:00-12:00)</option>
              <option value="weekday-afternoon">平日下午 (14:00-18:00)</option>
              <option value="weekday-night">平日晚間 (19:00-21:00)</option>
              <option value="weekend">週末全天</option>
            </Select>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 操作按鈕 */}
      <div className="mt-8 flex gap-3">
        <Button 
          variant="secondary" 
          onClick={prev}
          disabled={i === 0}
          className="flex-1"
        >
          上一步
        </Button>
        {i < steps.length - 1 ? (
          <Button onClick={next} className="flex-1">
            下一步
          </Button>
        ) : (
          <Button onClick={submit} className="flex-1">
            完成並獲得推薦
          </Button>
        )}
      </div>
    </Card>
  );
}