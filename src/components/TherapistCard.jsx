// src/components/TherapistCard.jsx

import { Button, Card, Tag, Badge } from './UI.jsx';
import { Link } from 'react-router-dom';
import { money, dt } from '../utils/format.js';
import { motion } from 'framer-motion';
import { CiLocationOn, CiCalendar, CiCircleCheck } from 'react-icons/ci';
import { HiOutlineChatAlt2 } from 'react-icons/hi';

export default function TherapistCard({ t }) {
  return (
    <Card hover className="flex flex-col sm:flex-row gap-5 group">
      <div className="relative">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          src={t.avatar} 
          alt={t.name} 
          className="w-full sm:w-28 h-48 sm:h-28 rounded-xl object-cover" 
        />
        <div className="absolute top-2 right-2">
          <Badge variant="success" dot>在線</Badge>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-900 mb-1 truncate">{t.name}</h3>
            <p className="text-sm text-gray-600 truncate">{t.headline}</p>
          </div>
          <div className="flex items-center gap-1 text-yellow-500">
            <span className="text-lg">★</span>
            <span className="font-semibold">{t.rating}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {t.approaches.map(a => (
            <Tag key={a} variant="primary" size="sm">{a}</Tag>
          ))}
          {t.specialties.slice(0,3).map(s => (
            <Tag key={s} size="sm">{s}</Tag>
          ))}
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${t.online ? 'bg-green-500' : 'bg-gray-400'}`} />
            {t.online ? '線上諮商' : '實體諮商'}
            <span className="text-gray-400">·</span>
            <CiLocationOn className="w-4 h-4" />
            {t.city}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-900">
              {money(t.feeMin)} - {money(t.feeMax)}
            </span>
            <span className="text-gray-400">/ 50分鐘</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <CiCalendar className="w-4 h-4" />
            <span>最近可預約：{dt(t.nextAvailable)}</span>
          </div>
        </div>
      </div>

      <div className="flex sm:flex-col gap-3 sm:justify-center">
        <Link to={`/therapists/${t.id}`} className="flex-1 sm:flex-none">
          <Button className="w-full sm:w-32">
            <CiCircleCheck className="w-5 h-5" />
            查看詳情
          </Button>
        </Link>
        <Button variant="secondary" className="flex-1 sm:flex-none sm:w-32">
          <HiOutlineChatAlt2 className="w-5 h-5" />
          私訊
        </Button>
      </div>
    </Card>
  );
}