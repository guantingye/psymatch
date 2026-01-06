// client/src/components/Hero.jsx

import { Button } from './UI.jsx';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CiStethoscope, CiLock } from 'react-icons/ci';
import { HiOutlineCheckCircle, HiOutlineStar, HiOutlineShieldCheck } from 'react-icons/hi';
import { BsClipboardCheck } from 'react-icons/bs';

export default function Hero() {
  const features = [
    { icon: HiOutlineCheckCircle, text: '專業認證心理師' },
    { icon: HiOutlineShieldCheck, text: '隱私安全保密' },
    { icon: BsClipboardCheck, text: '彈性線上/實體' }
  ];

  const therapistCards = [
    {
      name: '林佳宜',
      specialty: 'CBT / 焦慮議題',
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
      rating: 4.9,
      license: 'PSY-011234'
    },
    {
      name: '王承恩',
      specialty: '人本 / 關係諮商',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      rating: 4.8,
      license: 'PSY-022456'
    },
    {
      name: '陳雅婷',
      specialty: 'ACT / 職場壓力',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      rating: 4.9,
      license: 'PSY-033789'
    }
  ];

  return (
    <div className="relative bg-gradient-to-br from-primary/5 via-white to-primaryLight/10 py-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primaryLight/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-6"
          >
            <CiStethoscope className="w-5 h-5" />
            台灣專業心理諮商媒合平台
          </motion.div>

          <motion.h1 
            className="text-5xl lg:text-6xl font-bold leading-tight text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            找到適合你的
            <span className="text-primary block mt-2">心理師</span>
          </motion.h1>

          <motion.p 
            className="text-xl text-gray-600 leading-relaxed mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            透過科學量表與專業演算法，精準媒合最適合您的心理師。
            支援線上與實體諮商，讓心理健康照護更便利。
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/assessment" className="flex-1 sm:flex-none">
              <Button size="lg" className="w-full sm:w-auto shadow-xl">
                開始量表推薦
              </Button>
            </Link>
            <Link to="/therapists" className="flex-1 sm:flex-none">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto shadow-lg">
                瀏覽心理師名單
              </Button>
            </Link>
          </motion.div>

          <motion.div 
            className="flex flex-wrap gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-700">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative"
        >
          <div className="grid grid-cols-1 gap-4">
            {therapistCards.map((therapist, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    src={therapist.avatar}
                    alt={therapist.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {therapist.name} 心理師
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">{therapist.specialty}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <HiOutlineStar className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold text-gray-700">{therapist.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <CiLock className="w-3 h-3" />
                        <span>{therapist.license}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-center"
          >
            <Link to="/therapists" className="text-primary hover:text-primaryDark font-medium text-sm inline-flex items-center gap-2 group">
              查看更多 500+ 位認證心理師
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}