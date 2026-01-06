// src/components/Filters.jsx

import { Card, Select, Badge } from './UI.jsx';
import { motion } from 'framer-motion';
import { CiFilter, CiCircleRemove } from 'react-icons/ci';
import { HiOutlineLightBulb } from 'react-icons/hi';

export default function Filters({ value, onChange }) {
  const update = (k, v) => onChange({ ...value, [k]: v });

  const activeCount = [value.approach, value.topic, value.mode].filter(Boolean).length;

  return (
    <Card className="sticky top-20">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <CiFilter className="w-6 h-6 text-primary" />
          <h3 className="font-bold text-lg text-gray-900">篩選條件</h3>
        </div>
        {activeCount > 0 && (
          <Badge variant="primary">{activeCount} 項已選</Badge>
        )}
      </div>

      <div className="space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Select
            label="治療取向"
            value={value.approach}
            onChange={e => update('approach', e.target.value)}
          >
            <option value="">不限</option>
            <option value="CBT">認知行為治療 (CBT)</option>
            <option value="ACT">接納與承諾治療 (ACT)</option>
            <option value="Humanistic">人本取向</option>
            <option value="Psychodynamic">精神分析取向</option>
          </Select>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Select
            label="專長議題"
            value={value.topic}
            onChange={e => update('topic', e.target.value)}
          >
            <option value="">不限</option>
            <option value="焦慮">焦慮</option>
            <option value="失眠">失眠</option>
            <option value="伴侶">伴侶關係</option>
            <option value="職場壓力">職場壓力</option>
            <option value="家庭議題">家庭議題</option>
            <option value="自我探索">自我探索</option>
          </Select>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Select
            label="諮商模式"
            value={value.mode}
            onChange={e => update('mode', e.target.value)}
          >
            <option value="">不限</option>
            <option value="online">線上諮商</option>
            <option value="inperson">實體諮商</option>
          </Select>
        </motion.div>

        {activeCount > 0 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex items-center justify-center gap-2 text-sm text-primary hover:text-primary-dark font-medium py-2 hover:bg-primary/5 rounded-lg transition-all"
            onClick={() => onChange({ approach: '', topic: '', mode: '' })}
          >
            <CiCircleRemove className="w-5 h-5" />
            清除所有篩選
          </motion.button>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-xl">
          <HiOutlineLightBulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-blue-700">
            <div className="font-semibold mb-1">篩選提示</div>
            <div>選擇多個條件可以更精確地找到適合的心理師</div>
          </div>
        </div>
      </div>
    </Card>
  );
}