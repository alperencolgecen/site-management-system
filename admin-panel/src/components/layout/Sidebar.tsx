import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  Users, Shield, Key, Globe, Building2, Building, MapPin, Home,
  UserCircle, Car, PawPrint, CreditCard, KeyRound, FileText, Wallet,
  Receipt, DollarSign, Landmark, Scale, Truck, Bell, MessageSquare,
  ClipboardList, Wrench, Package, CheckSquare, UserCheck, Calendar,
  LogIn, UserPlus, Vote, BarChart3, Zap, Activity, Settings, LogOut,
  ChevronDown, ChevronRight, X, HelpCircle, Cpu
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

interface MenuItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  children?: MenuItem[];
}

interface MenuGroup {
  title: string;
  accentColor: string;
  items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
  {
    title: 'KULLANICI YÖNETİMİ',
    accentColor: '#6366F1',
    items: [
      { path: '/kullanicilar', label: 'Kullanıcılar', icon: <Users className="w-4 h-4" /> },
      { path: '/roller', label: 'Roller', icon: <Shield className="w-4 h-4" /> },
      { path: '/yetkiler', label: 'Yetkiler', icon: <Key className="w-4 h-4" /> },
      { path: '/kullanici-rol', label: 'Kullanıcı-Rol', icon: <UserCheck className="w-4 h-4" /> },
      { path: '/rol-yetki', label: 'Rol-Yetki', icon: <KeyRound className="w-4 h-4" /> },
      { path: '/ip-beyaz-liste', label: 'IP Beyaz Liste', icon: <Shield className="w-4 h-4" /> },
      { path: '/kimlik-loglari', label: 'Kimlik Logları', icon: <Activity className="w-4 h-4" /> },
      { path: '/kullanici-rizalari', label: 'Kullanıcı Rızaları', icon: <FileText className="w-4 h-4" /> },
      { path: '/veri-politikalari', label: 'Veri Politikaları', icon: <Shield className="w-4 h-4" /> },
      { path: '/veri-talepleri', label: 'Veri Talepleri', icon: <ClipboardList className="w-4 h-4" /> },
    ]
  },
  {
    title: 'COĞRAFYA',
    accentColor: '#00F5FF',
    items: [
      { path: '/ulkeler', label: 'Ülkeler', icon: <Globe className="w-4 h-4" /> },
      { path: '/sehirler', label: 'Şehirler', icon: <Building2 className="w-4 h-4" /> },
      { path: '/ilceler', label: 'İlçeler', icon: <Building className="w-4 h-4" /> },
      { path: '/mahalleler', label: 'Mahalleler', icon: <MapPin className="w-4 h-4" /> },
    ]
  },
  {
    title: 'SİTE YAPISI',
    accentColor: '#00F5FF',
    items: [
      { path: '/siteler', label: 'Siteler', icon: <Building2 className="w-4 h-4" /> },
      { path: '/etaplar', label: 'Etaplar', icon: <Building className="w-4 h-4" /> },
      { path: '/bloklar', label: 'Bloklar', icon: <Home className="w-4 h-4" /> },
      { path: '/birim-tipleri', label: 'Birim Tipleri', icon: <FileText className="w-4 h-4" /> },
      { path: '/birimler', label: 'Birimler', icon: <Home className="w-4 h-4" /> },
      { path: '/ortak-alanlar', label: 'Ortak Alanlar', icon: <Building2 className="w-4 h-4" /> },
      { path: '/otopark-alanlari', label: 'Otopark Alanları', icon: <Car className="w-4 h-4" /> },
      { path: '/depolar', label: 'Depolar', icon: <Package className="w-4 h-4" /> },
      { path: '/kat-planlari', label: 'Kat Planları', icon: <Building className="w-4 h-4" /> },
    ]
  },
  {
    title: 'SAKİN YÖNETİMİ',
    accentColor: '#7C3AED',
    items: [
      { path: '/sakinler', label: 'Sakinler', icon: <UserCircle className="w-4 h-4" /> },
      { path: '/aile-uyeleri', label: 'Aile Üyeleri', icon: <Users className="w-4 h-4" /> },
      { path: '/araclar', label: 'Araçlar', icon: <Car className="w-4 h-4" /> },
      { path: '/evcil-hayvanlar', label: 'Evcil Hayvanlar', icon: <PawPrint className="w-4 h-4" /> },
      { path: '/erisim-kartlari', label: 'Erişim Kartları', icon: <CreditCard className="w-4 h-4" /> },
      { path: '/kiralamalar', label: 'Kiralamalar', icon: <KeyRound className="w-4 h-4" /> },
      { path: '/mulk-sahipleri', label: 'Mülk Sahipleri', icon: <UserCircle className="w-4 h-4" /> },
    ]
  },
  {
    title: 'MUHASEBE',
    accentColor: '#10B981',
    items: [
      { path: '/aidatlar', label: 'Aidatlar', icon: <Wallet className="w-4 h-4" /> },
      { path: '/aidat-tahakkuklari', label: 'Aidat Tahakkukları', icon: <Receipt className="w-4 h-4" /> },
      { path: '/odemeler', label: 'Ödemeler', icon: <DollarSign className="w-4 h-4" /> },
      { path: '/faturalar', label: 'Faturalar', icon: <FileText className="w-4 h-4" /> },
      { path: '/giderler', label: 'Giderler', icon: <Receipt className="w-4 h-4" /> },
      { path: '/banka-hesaplari', label: 'Banka Hesapları', icon: <Landmark className="w-4 h-4" /> },
      { path: '/avukatlar', label: 'Avukatlar', icon: <Scale className="w-4 h-4" /> },
      { path: '/hukuki-takipler', label: 'Hukuki Takipler', icon: <Scale className="w-4 h-4" /> },
      { path: '/tedarikciler', label: 'Tedarikçiler', icon: <Truck className="w-4 h-4" /> },
    ]
  },
  {
    title: 'İLETİŞİM',
    accentColor: '#F59E0B',
    items: [
      { path: '/duyurular', label: 'Duyurular', icon: <Bell className="w-4 h-4" /> },
      { path: '/mesajlar', label: 'Mesajlar', icon: <MessageSquare className="w-4 h-4" /> },
      { path: '/bildirim-loglari', label: 'Bildirim Logları', icon: <ClipboardList className="w-4 h-4" /> },
    ]
  },
  {
    title: 'TEKNİK BAKIM',
    accentColor: '#3B82F6',
    items: [
      { path: '/bakim-planlari', label: 'Bakım Planları', icon: <Calendar className="w-4 h-4" /> },
      { path: '/bakim-sozlesmeleri', label: 'Bakım Sözleşmeleri', icon: <FileText className="w-4 h-4" /> },
      { path: '/eksiklikler', label: 'Eksiklikler', icon: <CheckSquare className="w-4 h-4" /> },
      { path: '/stoklar', label: 'Stoklar', icon: <Package className="w-4 h-4" /> },
      { path: '/gorevler', label: 'Görevler', icon: <CheckSquare className="w-4 h-4" /> },
    ]
  },
  {
    title: 'GÜVENLİK',
    accentColor: '#EF4444',
    items: [
      { path: '/personeller', label: 'Personeller', icon: <UserCheck className="w-4 h-4" /> },
      { path: '/vardiyalar', label: 'Vardiyalar', icon: <Calendar className="w-4 h-4" /> },
      { path: '/devriye-loglari', label: 'Devriye Logları', icon: <Activity className="w-4 h-4" /> },
      { path: '/giris-kayitlari', label: 'Giriş Kayıtları', icon: <LogIn className="w-4 h-4" /> },
      { path: '/ziyaretci-kayitlari', label: 'Ziyaretçi Kayıtları', icon: <UserPlus className="w-4 h-4" /> },
      { path: '/izin-talepleri', label: 'İzin Talepleri', icon: <FileText className="w-4 h-4" /> },
    ]
  },
  {
    title: 'ANKET & TOPLULUK',
    accentColor: '#C084FC',
    items: [
      { path: '/anketler', label: 'Anketler', icon: <ClipboardList className="w-4 h-4" /> },
      { path: '/anket-sorulari', label: 'Anket Soruları', icon: <HelpCircle className="w-4 h-4" /> },
      { path: '/genel-toplantilar', label: 'Genel Toplantılar', icon: <Users className="w-4 h-4" /> },
      { path: '/oylamalar', label: 'Oylamalar', icon: <Vote className="w-4 h-4" /> },
    ]
  },
  {
    title: 'ENERJİ',
    accentColor: '#FCD34D',
    items: [
      { path: '/enerji-sayaclari', label: 'Enerji Sayaçları', icon: <Zap className="w-4 h-4" /> },
      { path: '/jenerator-loglari', label: 'Jeneratör Logları', icon: <Activity className="w-4 h-4" /> },
      { path: '/sayac-okumalari', label: 'Sayaç Okumaları', icon: <BarChart3 className="w-4 h-4" /> },
    ]
  },
  {
    title: 'SOSYAL & HİZMET',
    accentColor: '#EC4899',
    items: [
      { path: '/tesisler', label: 'Tesisler', icon: <Building2 className="w-4 h-4" /> },
      { path: '/rezervasyonlar', label: 'Rezervasyonlar', icon: <Calendar className="w-4 h-4" /> },
      { path: '/sosyal-etkinlikler', label: 'Sosyal Etkinlikler', icon: <Users className="w-4 h-4" /> },
    ]
  },
  {
    title: 'AKILLI BİNA',
    accentColor: '#22D3EE',
    items: [
      { path: '/iot-cihazlari', label: 'IoT Cihazları', icon: <Cpu className="w-4 h-4" /> },
      { path: '/iot-uyarilari', label: 'IoT Uyarıları', icon: <Bell className="w-4 h-4" /> },
      { path: '/denetim-loglari', label: 'Denetim Logları', icon: <Activity className="w-4 h-4" /> },
      { path: '/sistem-ayarlari', label: 'Sistem Ayarları', icon: <Settings className="w-4 h-4" /> },
    ]
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  const location = useLocation();
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['KULLANICI YÖNETİMİ']);

  const toggleGroup = (title: string) => {
    setExpandedGroups(prev =>
      prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]
    );
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      <aside
        className={clsx(
          'fixed lg:static inset-y-0 left-0 z-50 bg-[#0B0C10] border-r border-white/10',
          'w-[14.285%] min-w-[200px] max-w-[280px] flex flex-col h-screen',
          'transform transition-transform duration-300 ease-out',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="h-16 flex items-center px-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">Site Yönetimi</h1>
              <p className="text-[10px] text-gray-500">Admin Panel</p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="lg:hidden ml-auto p-2 hover:bg-white/10 rounded-lg"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 pb-24 sidebar-scrollbar max-h-[calc(100vh-200px)]">
          {menuGroups.map((group) => {
            const isExpanded = expandedGroups.includes(group.title);
            return (
              <div key={group.title} className="mb-2">
                <button
                  onClick={() => toggleGroup(group.title)}
                  className="w-full flex items-center justify-between px-3 py-2 text-[10px] font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-400 transition-colors"
                >
                  <span style={{ color: isExpanded ? group.accentColor : undefined }}>
                    {group.title}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-3 h-3" style={{ color: group.accentColor }} />
                  ) : (
                    <ChevronRight className="w-3 h-3" />
                  )}
                </button>
                {isExpanded && (
                  <div className="mt-1 space-y-0.5">
                    {group.items.map((item) => {
                      const isActive = location.pathname === item.path;
                      const iconStyle = isActive
                        ? {
                            backgroundColor: `${group.accentColor}14`,
                            borderColor: `${group.accentColor}33`,
                            color: group.accentColor,
                          }
                        : undefined;
                      return (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          className={clsx(
                            'flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all duration-200',
                            isActive
                              ? 'bg-white/[0.10] text-white font-medium'
                              : 'text-gray-400 hover:text-white hover:bg-white/[0.06]'
                          )}
                          style={{
                            borderLeft: isActive ? `3px solid ${group.accentColor}` : '3px solid transparent',
                          }}
                        >
                          <div
                            className={clsx(
                              'h-7 w-7 shrink-0 rounded-md border flex items-center justify-center transition-colors',
                              isActive ? 'border-transparent' : 'border-white/10 bg-white/[0.04] text-gray-400'
                            )}
                            style={iconStyle}
                          >
                            {item.icon}
                          </div>
                          <span className="truncate">{item.label}</span>
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 bg-[#0B0C10] absolute bottom-0 left-0 right-0 z-[100]">
          <NavLink
            to="/profil"
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-medium">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">Admin Kullanıcı</p>
              <p className="text-[10px] text-gray-500 truncate">admin@site.com</p>
            </div>
          </NavLink>
          <button className="w-full flex items-center gap-3 px-3 py-2 mt-1 rounded-lg text-xs text-red-400 hover:bg-red-500/10 transition-colors">
            <LogOut className="w-4 h-4" />
            Çıkış Yap
          </button>
        </div>
      </aside>
    </>
  );
};
