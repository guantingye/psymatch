// src/routes/Therapists.jsx

import { useMemo, useState, useEffect } from 'react';
import { therapists as mock } from '../data/mockTherapists.js';
import Filters from '../components/Filters.jsx';
import TherapistCard from '../components/TherapistCard.jsx';
import { Skeleton, EmptyState, Button } from '../components/UI';
import { StaggerContainer, StaggerItem } from '../components/PageTransition';

export default function Therapists() {
  const [f, setF] = useState({ approach: '', topic: '', mode: '' });
  const [loading, setLoading] = useState(true);

  // 模擬載入效果
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [f]);

  const list = useMemo(() => {
    return mock.filter(t => {
      const okA = f.approach ? t.approaches.includes(f.approach) : true;
      const okT = f.topic ? t.specialties.includes(f.topic) : true;
      const okM = f.mode ? (f.mode === 'online' ? t.online : !t.online) : true;
      return okA && okT && okM;
    });
  }, [f]);

  const hasActiveFilters = f.approach || f.topic || f.mode;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-[260px,1fr] gap-6">
      <Filters value={f} onChange={setF} />

      <div>
        {/* 結果標題 */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {loading ? (
              <Skeleton className="h-7 w-40" />
            ) : (
              `找到 ${list.length} 位心理師`
            )}
          </h2>
          {hasActiveFilters && !loading && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setF({ approach: '', topic: '', mode: '' })}
            >
              清除篩選
            </Button>
          )}
        </div>

        {/* 載入狀態 */}
        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white shadow-card rounded-xl2 p-5">
                <div className="flex gap-4">
                  <Skeleton variant="avatar" />
                  <div className="flex-1 space-y-3">
                    <Skeleton variant="title" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 心理師列表 */}
        {!loading && list.length > 0 && (
          <StaggerContainer className="space-y-4">
            {list.map(t => (
              <StaggerItem key={t.id}>
                <TherapistCard t={t} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        {/* 空狀態 */}
        {!loading && list.length === 0 && (
          <EmptyState
            icon="🔍"
            title="找不到符合條件的心理師"
            description={
              hasActiveFilters
                ? '試試調整篩選條件，或清除所有篩選來查看全部心理師'
                : '目前沒有可用的心理師'
            }
            action={
              hasActiveFilters && (
                <Button onClick={() => setF({ approach: '', topic: '', mode: '' })}>
                  清除所有篩選
                </Button>
              )
            }
          />
        )}
      </div>
    </div>
  );
}