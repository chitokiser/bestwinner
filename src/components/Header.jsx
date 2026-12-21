import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Globe, 
  ChevronDown, 
  Menu, 
  X
} from 'lucide-react';


// 한국어 화면 여부 (렌더 때 갱신) — 번역 안 된 문구를 한국어로 보여줄 때 사용
let __koLang = false;

export default function Header({ currentLang, setLang, t }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isBUDropdownOpen, setIsBUDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isWorkDropdownOpen, setIsWorkDropdownOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const languages = [
    { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'ko', label: '한국어', flag: '🇰🇷' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
  ];

  // 6 Business Units
  const isVi = currentLang === 'vi';
  __koLang = currentLang === 'ko';
  const isKo = currentLang === 'ko';

  const businessUnitsNav = [
    { id: 'interior', path: '/business/interior', name: isVi ? 'BEST winner interior Vn (Nội thất)' : isKo ? 'BEST winner interior Vn (인테리어)' : 'BEST winner interior Vn (Interior)', tag: 'Interior' },
    { id: 'elevator', path: '/business/elevator', name: isVi ? 'BEST winner elevator Vn (Thang máy)' : isKo ? 'BEST winner elevator Vn (엘리베이터)' : 'BEST winner elevator Vn (Elevator)', tag: 'Elevator' },
    { id: 'parking', path: '/business/parking', name: isVi ? 'BEST winner AI Smart Parking (Bãi đỗ xe AI)' : isKo ? 'BEST winner AI Smart Parking (AI 스마트파킹)' : 'BEST winner AI Smart Parking (AI Parking)', tag: 'AI Parking' },
    { id: 'firefighting', path: '/business/firefighting', name: isVi ? 'BEST winner Firefighting materials (Vật tư PCCC)' : isKo ? 'BEST winner Firefighting materials (소방자재)' : 'BEST winner Firefighting materials (Fire Safety)', tag: 'Fire Safety' },
    { id: 'waterproofing', path: '/business/waterproofing', name: isVi ? 'BEST winner Waterproofing Vn (Chống thấm)' : isKo ? 'BEST winner Waterproofing Vn (방수재)' : 'BEST winner Waterproofing Vn (Waterproof)', tag: 'Waterproof' },
    { id: 'energy', path: '/business/energy', name: isVi ? 'BEST winner Solar Energy (Năng lượng mặt trời)' : isKo ? 'BEST winner Solar Energy (태양광 에너지)' : 'BEST winner Solar Energy (Solar PVT)', tag: 'Solar PVT' },
    { id: 'agency', path: '/business/agency', name: isVi ? 'BEST winner Digital Agency Vn (Đại lý kỹ thuật số)' : isKo ? 'BEST winner Digital Agency Vn (베스트디지털에이젼시)' : 'BEST winner Digital Agency Vn (Digital Agency)', tag: 'Digital Agency' },
  ];

  const servicesNav = [
    { 
      id: 'ai-management', 
      path: '/services/ai-management', 
      name: isVi ? 'Quản lý AI (AI Management System)' : isKo ? 'AI경영관리 (AI Management System)' : 'AI Management System', 
      tag: 'AI Enterprise' 
    },
    { 
      id: 'products', 
      path: '/services/products', 
      name: isVi ? 'Sản phẩm kinh doanh (BEST Mall)' : isKo ? '판매제품 (BEST Mall / 상품)' : 'Products (BEST Mall)', 
      tag: 'On-Sale / BM' 
    },
    { 
      id: 'events', 
      path: '/services/events', 
      name: isVi ? 'Sự kiện & Voucher (BestClub)' : isKo ? '이벤트 (쿠폰·바우쳐 라운지)' : 'Events & Vouchers', 
      tag: 'Coupons / BM' 
    },
    { 
      id: 'megazine', 
      path: '/megazine', 
      name: isVi ? 'BEST MEGAZINE (Tạp chí AI)' : isKo ? 'BEST MEGAZINE (AI 매거진)' : 'BEST MEGAZINE (AI Expat Magazine)', 
      tag: '5x Daily AI' 
    },
    { 
      id: 'bestclub', 
      path: '/services/bestclub', 
      name: isVi ? 'BestClub (Nền tảng cửa hàng thành viên)' : isKo ? '베스트클럽 (가맹점 플랫폼)' : 'BestClub (Merchant Platform)', 
      tag: 'Points / Jackpot' 
    },
    { 
      id: 'bestclub-game', 
      path: '/services/bestclub-game', 
      name: isVi ? 'Game BestClub (Săn quái · Tìm kho báu)' : isKo ? '베스트클럽 게임 (몬스터 사냥·보물찾기)' : 'BestClub Game (Monsters & Treasure)', 
      tag: 'GP → BM'
    },
    {
      id: 'bestmario',
      path: '/services/bestmario',
      name: isVi ? 'BestMario (Dịch vụ tại nhà Hà Nội)' : isKo ? '베스트마리오 (하노이 홈서비스)' : 'BestMario (Hanoi Home Services)',
      tag: 'Home Service'
    },
  ];

  // 작업실 (견적 > 3D디자인 > 캐드) — 정적 HTML 작업 도구
  const workNav = [
    {
      id: 'work-quote',
      path: '/work/',
      name: isVi ? 'Báo giá (Mẫu báo giá chung)' : isKo ? '견적 · 범용 견적서 양식' : 'Quotation (General Template)',
      tag: '견적'
    },
    {
      id: 'work-saehan',
      path: '/work/saehan/',
      name: isVi ? 'Báo giá · Saehan Package Vina' : isKo ? '견적 · Saehan Package Vina' : 'Quotation · Saehan Package Vina',
      tag: 'SHpak'
    },
    {
      id: 'work-3d',
      path: '/shpak-3d/',
      name: isVi ? 'Thiết kế 3D (SHpak 1:1 3D Viewer)' : isKo ? '3D 디자인 (SHpak 실측 3D 뷰어)' : '3D Design (SHpak 1:1 3D Viewer)',
      tag: '3D 디자인'
    },
    {
      id: 'work-cad',
      path: '/work/cad/',
      name: isVi ? 'CAD & Bản vẽ (Trình xem bản vẽ)' : isKo ? '캐드 (CAD · 평면도 뷰어)' : 'CAD & Drawings Viewer',
      tag: '캐드'
    },
  ];

  const handleNavClick = (path, isStatic = false) => {
    setIsMobileMenuOpen(false);
    setIsBUDropdownOpen(false);
    setIsServicesDropdownOpen(false);
    setIsWorkDropdownOpen(false);
    if (path.startsWith('http')) {
      window.open(path, '_blank', 'noopener,noreferrer');
      return;
    }
    if (isStatic) {
      window.location.href = path;
      return;
    }
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-navy-800/80 bg-navy-950/90 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo on Left */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 group" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img 
              src="/images/logo/logo.png" 
              alt="BEST winner Group Vietnam" 
              className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <div className="hidden sm:block border-l border-navy-800 pl-3">
              <span className="text-xs font-black tracking-wider text-white uppercase block leading-none">
                BEST winner <span className="gold-gradient-text">Group</span>
              </span>
              <span className="text-[10px] text-chrome-400 font-medium tracking-widest block mt-0.5">
                {__koLang ? "베트남 공식 법인" : "Vietnam Official"}
              </span>
            </div>
          </Link>

          {/* Simple Header Navbar: 1. 홈 | 2. 서비스 Dropdown (AI경영관리) | 3. 사업분야 Dropdown */}
          <nav className="hidden md:flex items-center space-x-2">
            
            {/* 1. 홈 */}
            <Link
              to="/"
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                location.pathname === '/' 
                  ? 'text-gold-400 bg-navy-900 border border-gold-500/30 shadow-sm' 
                  : 'text-slate-200 hover:bg-navy-900/80 hover:text-gold-400'
              }`}
            >
              {t.nav.home}
            </Link>

            {/* 2. 서비스 Dropdown (AI경영관리) */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsServicesDropdownOpen(!isServicesDropdownOpen);
                  setIsBUDropdownOpen(false);
                  setIsWorkDropdownOpen(false);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center ${
                  location.pathname.startsWith('/services') 
                    ? 'text-gold-400 bg-navy-900 border border-gold-500/30 shadow-sm' 
                    : 'text-slate-200 hover:bg-navy-900/80 hover:text-gold-400'
                }`}
              >
                <span>{t.nav.services || (isKo ? '서비스' : isVi ? 'Dịch vụ' : 'Services')}</span>
                <ChevronDown className="w-4 h-4 ml-1.5 text-gold-500" />
              </button>

              {isServicesDropdownOpen && (
                <div className="absolute left-0 mt-2 w-80 bg-navy-900/95 backdrop-blur-xl border border-gold-500/30 rounded-2xl shadow-2xl py-2 z-50 divide-y divide-navy-800">
                  {servicesNav.map((srv) => (
                    <button
                      key={srv.id}
                      onClick={() => handleNavClick(srv.path)}
                      className={`w-full text-left px-4 py-3 text-xs text-slate-200 hover:bg-navy-800 hover:text-gold-400 transition-colors flex items-center justify-between group ${
                        location.pathname === srv.path ? 'bg-navy-800/80 text-gold-400 font-bold' : ''
                      }`}
                    >
                      <span className="font-bold group-hover:translate-x-1 transition-transform">{srv.name}</span>
                      <span className="text-[10px] bg-gold-500/20 text-gold-400 px-2 py-0.5 rounded-full border border-gold-500/40">
                        {srv.tag}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. 사업분야 Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsBUDropdownOpen(!isBUDropdownOpen);
                  setIsServicesDropdownOpen(false);
                  setIsWorkDropdownOpen(false);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center ${
                  location.pathname.startsWith('/business') 
                    ? 'text-gold-400 bg-navy-900 border border-gold-500/30 shadow-sm' 
                    : 'text-slate-200 hover:bg-navy-900/80 hover:text-gold-400'
                }`}
              >
                <span>{t.nav.business}</span>
                <ChevronDown className="w-4 h-4 ml-1.5 text-gold-500" />
              </button>

              {isBUDropdownOpen && (
                <div className="absolute left-0 mt-2 w-80 bg-navy-900/95 backdrop-blur-xl border border-gold-500/30 rounded-2xl shadow-2xl py-2 z-50 divide-y divide-navy-800">
                  {businessUnitsNav.map((bu) => (
                    <button
                      key={bu.id}
                      onClick={() => handleNavClick(bu.path)}
                      className={`w-full text-left px-4 py-3 text-xs text-slate-200 hover:bg-navy-800 hover:text-gold-400 transition-colors flex items-center justify-between group ${
                        location.pathname === bu.path ? 'bg-navy-800/80 text-gold-400 font-bold' : ''
                      }`}
                    >
                      <span className="font-bold group-hover:translate-x-1 transition-transform">{bu.name}</span>
                      <span className="text-[10px] bg-navy-950 text-gold-400 px-2 py-0.5 rounded-full border border-navy-700">
                        {bu.tag}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 4. 작업실 Dropdown (견적 > 3D디자인 > 캐드) */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsWorkDropdownOpen(!isWorkDropdownOpen);
                  setIsServicesDropdownOpen(false);
                  setIsBUDropdownOpen(false);
                }}
                className="px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center text-slate-200 hover:bg-navy-900/80 hover:text-gold-400"
              >
                <span>{isKo ? '작업실' : isVi ? 'Phòng làm việc' : 'Workroom'}</span>
                <ChevronDown className="w-4 h-4 ml-1.5 text-gold-500" />
              </button>

              {isWorkDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-navy-900/95 backdrop-blur-xl border border-gold-500/30 rounded-2xl shadow-2xl py-2 z-50 divide-y divide-navy-800">
                  {workNav.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.path, true)}
                      className="w-full text-left px-4 py-3 text-xs text-slate-200 hover:bg-navy-800 hover:text-gold-400 transition-colors flex items-center justify-between group"
                    >
                      <span className="font-bold group-hover:translate-x-1 transition-transform">{item.name}</span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/40 shrink-0 ml-2">
                        {item.tag}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

          </nav>

          {/* Right Controls: Language Selector */}
          <div className="hidden md:flex items-center space-x-3">
            
            {/* Globe Multi-Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-navy-900 border border-navy-800 text-xs font-semibold text-slate-200 hover:border-gold-500/40 transition-colors"
              >
                <Globe className="w-4 h-4 text-gold-400" />
                <span>{languages.find(l => l.code === currentLang)?.flag}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {isLangDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-navy-900 border border-gold-500/30 rounded-xl shadow-2xl z-50 py-1 overflow-hidden">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLang(lang.code);
                        setIsLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs flex items-center space-x-2 hover:bg-navy-800 transition-colors ${
                        currentLang === lang.code ? 'text-gold-400 font-bold bg-navy-800/80' : 'text-slate-300'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl bg-navy-900 text-slate-200 hover:text-gold-400 border border-navy-800"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-navy-950 border-b border-navy-800 px-4 pt-3 pb-6 space-y-4 shadow-2xl">
          
          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between pb-3 border-b border-navy-800">
            <span className="text-xs font-bold text-slate-400 flex items-center">
              <Globe className="w-3.5 h-3.5 text-gold-400 mr-1.5" />
              {isKo ? "언어 선택" : isVi ? "Chọn ngôn ngữ" : "Language"}
            </span>
            <div className="flex space-x-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLang(lang.code)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all min-h-[36px] flex items-center space-x-1 ${
                    currentLang === lang.code 
                      ? 'bg-gold-500 text-navy-950 shadow-sm' 
                      : 'bg-navy-900 text-slate-300 border border-navy-800 hover:border-gold-500/30'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span className="uppercase">{lang.code}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => handleNavClick('/')}
            className="w-full text-left px-3 py-3 text-sm font-bold text-slate-200 hover:bg-navy-900 rounded-xl min-h-[44px] flex items-center"
          >
            {t.nav.home}
          </button>
          
          {/* Services Section in Mobile */}
          <div className="pl-3 py-1 space-y-2 border-l-2 border-cyan-500/50">
            <p className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              {t.nav.services || (isKo ? '서비스' : isVi ? 'Dịch vụ' : 'Services')}
            </p>
            {servicesNav.map((srv) => (
              <button
                key={srv.id}
                onClick={() => handleNavClick(srv.path)}
                className="block w-full text-left text-xs text-slate-300 hover:text-gold-400 py-2 font-semibold min-h-[40px] flex items-center"
              >
                • {srv.name}
              </button>
            ))}
          </div>

          {/* Business Areas Section in Mobile */}
          <div className="pl-3 py-1 space-y-2 border-l-2 border-gold-500/50">
            <p className="text-xs font-bold text-gold-400 uppercase tracking-wider">{t.nav.business}</p>
            {businessUnitsNav.map((bu) => (
              <button
                key={bu.id}
                onClick={() => handleNavClick(bu.path)}
                className="block w-full text-left text-xs text-slate-300 hover:text-gold-400 py-2 font-semibold min-h-[40px] flex items-center"
              >
                • {bu.name}
              </button>
            ))}
          </div>

          {/* Workroom Section in Mobile */}
          <div className="pl-3 py-1 space-y-2 border-l-2 border-emerald-500/50">
            <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              {isKo ? '작업실 (견적 · 3D · 캐드)' : isVi ? 'Phòng làm việc (Báo giá · 3D · CAD)' : 'Workroom (Quote · 3D · CAD)'}
            </p>
            {workNav.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.path, true)}
                className="block w-full text-left text-xs text-slate-300 hover:text-emerald-300 py-2 font-semibold min-h-[40px] flex items-center"
              >
                • {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
