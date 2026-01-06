// src/components/ScheduleGrid.jsx

import { Card, Button } from './UI.jsx';
import { dt } from '../utils/format';
import { motion } from 'framer-motion';
import { CiCalendar, CiCircleCheck } from 'react-icons/ci';

export default function ScheduleGrid({ slots = [], onPick = () => {} }) {
  if (!slots.length) {
    return (
      <Card className="text-center py-12 text-gray-500">
        <CiCalendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <div className="text-lg font-medium">尚無可預約時段</div>
        <div className="text-sm mt-1">心理師尚未開放預約時段</div>
      </Card>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {slots.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ y: -4 }}
        >
          <Card className="flex flex-col gap-4 hover:shadow-xl hover:border-primary transition-all border border-gray-100 group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                <CiCalendar className="w-6 h-6 text-primary group-hover:text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-gray-900 truncate">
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
            <Button size="sm" onClick={() => onPick(s)} className="w-full group-hover:scale-105 transition-transform">
              <CiCircleCheck className="w-5 h-5" />
              預約此時段
            </Button>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}