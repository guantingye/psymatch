// client/src/routes/Home.jsx

import Hero from '../components/Hero.jsx';
import { SectionTitle, Card, Button, Badge } from '../components/UI';
import { StaggerContainer, StaggerItem } from '../components/PageTransition';
import { Link } from 'react-router-dom';
import { 
  TfiThought,
  TfiHeartBroken
} from 'react-icons/tfi';
import { 
  BsEnvelopeOpenHeart,
  BsClipboardData,
  BsBalloon
} from 'react-icons/bs';
import { 
  AiOutlineSetting
} from 'react-icons/ai';
import { 
  CiViewList, 
  CiStethoscope, 
  CiCalendar,
} from 'react-icons/ci';
import { 
  HiOutlineCheckCircle, 
  HiOutlineLockClosed, 
  HiOutlineCreditCard, 
  HiOutlineDeviceMobile,
  HiOutlineStar,
  HiOutlineHeart
} from 'react-icons/hi';
import { motion } from 'framer-motion';

export default function Home() {
  const steps = [
    { 
      icon: CiViewList, 
      title: '完成專業量表', 
      desc: '填寫經過驗證的心理評估量表，建立您的需求輪廓。僅需 5-10 分鐘。',
      color: 'bg-blue-500'
    },
    { 
      icon: AiOutlineSetting, 
      title: 'AI 智能媒合', 
      desc: '根據您的議題、偏好取向、時段與預算，由演算法推薦最適合的心理師。',
      color: 'bg-purple-500'
    },
    { 
      icon: CiCalendar, 
      title: '彈性預約諮商', 
      desc: '選擇合適時段線上預約，或先透過平台訊息與心理師溝通。',
      color: 'bg-green-500'
    }
  ];

  const features = [
    { 
      icon: HiOutlineCheckCircle, 
      title: '專業認證', 
      desc: '所有心理師皆具備國家證照，經過嚴格審核',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    { 
      icon: HiOutlineLockClosed, 
      title: '隱私保護', 
      desc: '符合個資法與醫療法規範，完整資料加密',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    { 
      icon: HiOutlineCreditCard, 
      title: '透明收費', 
      desc: '費用公開透明，無隱藏費用，支援多元支付',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    { 
      icon: HiOutlineDeviceMobile, 
      title: '隨時隨地', 
      desc: '支援線上視訊與實體諮商，彈性配合您的需求',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const stats = [
    { number: '500+', label: '認證心理師', icon: CiStethoscope },
    { number: '10,000+', label: '成功配對', icon: HiOutlineCheckCircle },
    { number: '4.8/5', label: '平均滿意度', icon: HiOutlineStar },
    { number: '98%', label: '續約率', icon: HiOutlineHeart }
  ];

  const categories = [
    { name: '焦慮與壓力', count: '156 位心理師', icon: TfiThought, color: 'from-blue-500 to-cyan-500' },
    { name: '關係議題', count: '132 位心理師', icon: TfiHeartBroken, color: 'from-purple-500 to-pink-500' },
    { name: '職涯發展', count: '98 位心理師', icon: BsClipboardData, color: 'from-orange-500 to-red-500' },
    { name: '自我探索', count: '178 位心理師', icon: BsBalloon, color: 'from-green-500 to-teal-500' }
  ];

  const testimonials = [
    {
      name: '小美',
      role: '上班族',
      content: '透過平台找到很適合的心理師，幫助我處理職場壓力。諮商過程專業且溫暖。',
      avatar: 'https://i.pravatar.cc/100?img=10',
      rating: 5
    },
    {
      name: 'David',
      role: '研究生',
      content: '量表推薦系統很準確，媒合的心理師真的很了解我的需求。',
      avatar: 'https://i.pravatar.cc/100?img=12',
      rating: 5
    },
    {
      name: '阿華',
      role: '自由工作者',
      content: '線上諮商很方便，不用擔心地點和時間問題。心理師很專業！',
      avatar: 'https://i.pravatar.cc/100?img=14',
      rating: 5
    }
  ];

  return (
    <>
      <Hero />

      <div className="max-w-6xl mx-auto px-4 space-y-24 py-20">
        {/* 數據統計 */}
        <section>
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <StaggerItem key={i}>
                <Card hover className="text-center group">
                  <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                    <stat.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* 如何運作 */}
        <section>
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="primary" className="mb-4">使用流程</Badge>
              <SectionTitle className="text-4xl">簡單三步驟，開始諮商</SectionTitle>
              <p className="text-gray-600 mt-3 text-lg">科學化媒合流程，讓您快速找到適配的心理師</p>
            </motion.div>
          </div>

          <StaggerContainer className="space-y-6">
            {steps.map((step, i) => (
              <StaggerItem key={i}>
                <Card hover className="flex items-start gap-6 group">
                  <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl font-bold text-gray-300">0{i + 1}</span>
                      <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* 服務特色 */}
        <section>
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="secondary" className="mb-4">為什麼選擇我們</Badge>
              <SectionTitle className="text-4xl">專業、安全、便利</SectionTitle>
              <p className="text-gray-600 mt-3 text-lg">專業、安全、便利的心理諮商媒合服務</p>
            </motion.div>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <StaggerItem key={i}>
                <Card hover className="text-center h-full group">
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all`}>
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* 熱門議題分類 */}
        <section>
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="primary" className="mb-4">熱門議題</Badge>
              <SectionTitle className="text-4xl">找到適合您的專業領域</SectionTitle>
              <p className="text-gray-600 mt-3 text-lg">各領域專業心理師，提供全方位心理健康支持</p>
            </motion.div>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <StaggerItem key={i}>
                <Link to={`/therapists?specialty=${cat.name}`}>
                  <Card hover className="text-center group cursor-pointer">
                    <div className={`w-20 h-20 bg-gradient-to-br ${cat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all shadow-lg`}>
                      <cat.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-gray-900">{cat.name}</h3>
                    <p className="text-sm text-gray-500">{cat.count}</p>
                  </Card>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* 用戶見證 */}
        <section>
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="secondary" className="mb-4">真實回饋</Badge>
              <SectionTitle className="text-4xl">個案們的療癒故事</SectionTitle>
              <p className="text-gray-600 mt-3 text-lg">超過 10,000 位個案選擇我們開始療癒之旅</p>
            </motion.div>
          </div>

          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <Card hover className="h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={t.avatar} 
                      alt={t.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <div className="font-bold text-gray-900">{t.name}</div>
                      <div className="text-sm text-gray-500">{t.role}</div>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4 italic">"{t.content}"</p>
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <HiOutlineStar key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* CTA Section */}
        <section>
          <Card className="relative overflow-hidden border-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80" />
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>
            
            <div className="relative text-center py-16 px-6">
              <BsEnvelopeOpenHeart className="w-16 h-16 text-white mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-white mb-4">準備開始您的療癒之旅？</h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                立即填寫專業量表，讓我們為您精準媒合最適合的心理師
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/assessment">
                  <Button size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-xl px-8">
                    開始免費評估
                  </Button>
                </Link>
                <Link to="/therapists">
                  <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white/10 shadow-xl px-8">
                    瀏覽所有心理師
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </>
  );
}