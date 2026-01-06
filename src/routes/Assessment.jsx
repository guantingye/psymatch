import Stepper from '../components/Stepper.jsx';
import { therapists } from '../data/mockTherapists.js';
import TherapistCard from '../components/TherapistCard.jsx';
import { useState } from 'react';

export default function Assessment() {
  const [result, setResult] = useState(null);

  const finish = async (form) => {
    // 簡易前端規則式打分：議題吻合＋取向＋模式
    const score = (t) => {
      let s = 0;
      if (form.approach && t.approaches.includes(form.approach)) s += 0.3;
      if (form.mode === 'online' && t.online) s += 0.2;
      if (form.budget >= t.feeMin) s += 0.2;
      const topics = Object.keys(form.topics).filter(k => form.topics[k] >= 4);
      if (topics.some(tp => t.specialties.includes(tp))) s += 0.3;
      return s;
    };
    const ranked = therapists
      .map(t => ({ t, s: score(t) }))
      .sort((a,b) => b.s - a.s)
      .slice(0, 5)
      .map(x => x.t);
    setResult(ranked);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-[420px,1fr] gap-6">
      <Stepper onFinish={finish} />
      <div className="space-y-4">
        {!result && <div className="text-gray-600">完成量表後將顯示推薦結果。</div>}
        {result && result.map(t => <TherapistCard key={t.id} t={t} />)}
      </div>
    </div>
  );
}
