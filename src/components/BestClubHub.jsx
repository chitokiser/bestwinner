import React, { useEffect, useRef, useState } from 'react';
import { MERCHANT_CONFIG } from '../config/merchant';

// BestClub 공용 허브 위젯 (플랫폼 바로가기 · 공지사항 · 포인트 리워드 · 이벤트)
// 내용은 bestclubvn.netlify.app/merchant_hub_widget.html 한 곳에서 관리되어 모든 가맹점 사이트에 같이 반영됩니다.
const HUB_BASE = 'https://bestclubvn.netlify.app';

export default function BestClubHub({ t }) {
  const lang = ['ko', 'vi', 'en'].includes(t?.lang) ? t.lang : 'vi';
  const L = (vi, ko, en) => (lang === 'vi' ? vi : lang === 'ko' ? ko : en);
  const ref = useRef(null);
  const [height, setHeight] = useState(560);
  const wid = 'bw-hub';

  useEffect(() => {
    const onMsg = (e) => {
      if (e.origin !== HUB_BASE) return;
      const d = e.data;
      if (d && d.type === 'bestclub-hub-height' && d.wid === wid && d.height > 0 && d.height < 6000) setHeight(d.height);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const src = `${HUB_BASE}/merchant_hub_widget.html?merchant=${encodeURIComponent(MERCHANT_CONFIG.merchantId)}`
    + `&theme=${encodeURIComponent('#f59e0b')}&mode=dark&lang=${lang}&header=0&count=4&wid=${wid}`;

  return (
    <section id="bestclub-hub" className="bg-navy-950 border-t border-navy-800 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-amber-400 text-sm font-bold tracking-wide">BestClub</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            {L('Lối tắt BestClub · Thông báo · Sự kiện', 'BestClub 바로가기 · 공지 · 이벤트', 'BestClub shortcuts · Notices · Events')}
          </h2>
        </div>
        <iframe
          ref={ref}
          src={src}
          title="BestClub"
          loading="lazy"
          style={{ width: '100%', height: `${height}px`, border: 0, borderRadius: 14, display: 'block' }}
        />
      </div>
    </section>
  );
}
