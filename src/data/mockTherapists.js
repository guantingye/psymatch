// client/src/data/mockTherapists.js

export const therapists = [
  {
    id: 't_001',
    name: '林佳宜',
    title: '諮商心理師',
    licenseNumber: 'PSY-011234',
    headline: 'CBT / 焦慮與睡眠議題',
    approaches: ['CBT', 'ACT'],
    specialties: ['焦慮', '失眠', '職場壓力'],
    years: 8,
    feeMin: 1800,
    feeMax: 2400,
    online: true,
    city: '台北',
    nextAvailable: '2025-10-20T19:00:00+08:00',
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-20T19:00:00+08:00', end: '2025-10-20T19:50:00+08:00' },
      { start: '2025-10-21T20:00:00+08:00', end: '2025-10-21T20:50:00+08:00' }
    ],
    bio: '專長於焦慮與睡眠議題，採整合式認知行為取向，重視合作與步調。擁有多年臨床經驗，協助個案建立健康的生活模式。'
  },
  {
    id: 't_002',
    name: '王承恩',
    title: '臨床心理師',
    licenseNumber: 'PSY-022456',
    headline: '人本 / 親密與家庭關係',
    approaches: ['Humanistic', 'Emotion-Focused'],
    specialties: ['伴侶', '家庭議題', '自我探索'],
    years: 6,
    feeMin: 2000,
    feeMax: 2600,
    online: true,
    city: '新北',
    nextAvailable: '2025-10-22T18:30:00+08:00',
    rating: 4.7,
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-22T18:30:00+08:00', end: '2025-10-22T19:20:00+08:00' }
    ],
    bio: '以人本與情緒焦點為主，陪你釐清需求、建立關係界線。專精於伴侶諮商與家庭治療。'
  },
  {
    id: 't_003',
    name: '陳雅婷',
    title: '諮商心理師',
    licenseNumber: 'PSY-033789',
    headline: 'ACT / 職場壓力與人際',
    approaches: ['ACT', 'Mindfulness'],
    specialties: ['職場壓力', '人際困擾', '情緒調節'],
    years: 5,
    feeMin: 1600,
    feeMax: 2200,
    online: true,
    city: '台中',
    nextAvailable: '2025-10-21T14:00:00+08:00',
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-21T14:00:00+08:00', end: '2025-10-21T14:50:00+08:00' },
      { start: '2025-10-23T16:00:00+08:00', end: '2025-10-23T16:50:00+08:00' }
    ],
    bio: '運用接納承諾治療(ACT)與正念技巧，協助個案面對職場壓力與人際議題，建立心理彈性。'
  },
  {
    id: 't_004',
    name: '張志明',
    title: '臨床心理師',
    licenseNumber: 'PSY-044012',
    headline: '精神動力 / 深度自我探索',
    approaches: ['Psychodynamic', 'Relational'],
    specialties: ['自我探索', '童年創傷', '憂鬱'],
    years: 12,
    feeMin: 2200,
    feeMax: 3000,
    online: false,
    city: '台北',
    nextAvailable: '2025-10-24T10:00:00+08:00',
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-24T10:00:00+08:00', end: '2025-10-24T10:50:00+08:00' }
    ],
    bio: '精神動力取向資深心理師，專注於深度自我探索與潛意識議題，適合長期治療。'
  },
  {
    id: 't_005',
    name: '劉慧珍',
    title: '諮商心理師',
    licenseNumber: 'PSY-055345',
    headline: '敘事治療 / 生涯與自我認同',
    approaches: ['Narrative', 'Solution-Focused'],
    specialties: ['生涯發展', '自我認同', '失落悲傷'],
    years: 7,
    feeMin: 1800,
    feeMax: 2400,
    online: true,
    city: '高雄',
    nextAvailable: '2025-10-20T15:00:00+08:00',
    rating: 4.7,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-20T15:00:00+08:00', end: '2025-10-20T15:50:00+08:00' },
      { start: '2025-10-22T19:00:00+08:00', end: '2025-10-22T19:50:00+08:00' }
    ],
    bio: '運用敘事治療與焦點解決取向,協助個案重新書寫生命故事,找到自己的力量與方向。'
  },
  {
    id: 't_006',
    name: '黃俊傑',
    title: '臨床心理師',
    licenseNumber: 'PSY-066678',
    headline: 'DBT / 情緒困擾與邊緣性',
    approaches: ['DBT', 'CBT'],
    specialties: ['情緒調節', '自傷行為', '邊緣性人格'],
    years: 9,
    feeMin: 2000,
    feeMax: 2800,
    online: true,
    city: '台北',
    nextAvailable: '2025-10-21T18:00:00+08:00',
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-21T18:00:00+08:00', end: '2025-10-21T18:50:00+08:00' }
    ],
    bio: '專精辯證行為治療(DBT),協助情緒困擾與自傷個案發展情緒調節技巧與人際效能。'
  },
  {
    id: 't_007',
    name: '吳欣怡',
    title: '諮商心理師',
    licenseNumber: 'PSY-077901',
    headline: '遊戲治療 / 兒童青少年',
    approaches: ['Play Therapy', 'Family Therapy'],
    specialties: ['兒童議題', '青少年', '親子關係'],
    years: 6,
    feeMin: 1600,
    feeMax: 2200,
    online: false,
    city: '新竹',
    nextAvailable: '2025-10-23T10:00:00+08:00',
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-23T10:00:00+08:00', end: '2025-10-23T10:50:00+08:00' },
      { start: '2025-10-23T14:00:00+08:00', end: '2025-10-23T14:50:00+08:00' }
    ],
    bio: '兒童青少年專長心理師,運用遊戲治療與家族治療協助孩子表達情緒與改善親子互動。'
  },
  {
    id: 't_008',
    name: '李建宏',
    title: '臨床心理師',
    licenseNumber: 'PSY-088234',
    headline: 'EMDR / 創傷與壓力',
    approaches: ['EMDR', 'Trauma-Focused CBT'],
    specialties: ['創傷', 'PTSD', '壓力症候群'],
    years: 10,
    feeMin: 2400,
    feeMax: 3200,
    online: true,
    city: '台中',
    nextAvailable: '2025-10-22T09:00:00+08:00',
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-22T09:00:00+08:00', end: '2025-10-22T09:50:00+08:00' }
    ],
    bio: '創傷治療專家,運用EMDR眼動減敏與歷程更新療法,協助創傷後壓力症候群個案復原。'
  },
  {
    id: 't_009',
    name: '鄭美玲',
    title: '諮商心理師',
    licenseNumber: 'PSY-099567',
    headline: '存在主義 / 生命意義探索',
    approaches: ['Existential', 'Logotherapy'],
    specialties: ['生命意義', '存在焦慮', '靈性議題'],
    years: 11,
    feeMin: 2000,
    feeMax: 2600,
    online: true,
    city: '台南',
    nextAvailable: '2025-10-24T14:00:00+08:00',
    rating: 4.7,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-24T14:00:00+08:00', end: '2025-10-24T14:50:00+08:00' }
    ],
    bio: '存在主義取向心理師,陪伴個案探索生命意義、面對存在焦慮,尋找屬於自己的人生方向。'
  },
  {
    id: 't_010',
    name: '周文智',
    title: '臨床心理師',
    licenseNumber: 'PSY-100890',
    headline: 'IFS / 內在系統與自我整合',
    approaches: ['IFS', 'Schema Therapy'],
    specialties: ['內在衝突', '自我整合', '複雜創傷'],
    years: 8,
    feeMin: 2200,
    feeMax: 2800,
    online: true,
    city: '台北',
    nextAvailable: '2025-10-20T17:00:00+08:00',
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    slots: [
      { start: '2025-10-20T17:00:00+08:00', end: '2025-10-20T17:50:00+08:00' },
      { start: '2025-10-21T17:00:00+08:00', end: '2025-10-21T17:50:00+08:00' }
    ],
    bio: '專精內在家庭系統(IFS)與基模治療,協助個案整合內在不同部分,達到自我和諧與完整。'
  }
];