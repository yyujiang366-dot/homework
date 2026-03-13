import React, { useEffect, useState, useMemo } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useParams, 
  useLocation,
  useNavigate
} from 'react-router-dom';
import { 
  Map, 
  Info,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  Database,
  Target,
  Zap,
  Layers,
  Circle,
  BarChart3,
  Dot,
  Navigation,
  MapPin,
  Box,
  Layout,
  Search,
  Filter,
  Globe,
  ChevronRight,
  Menu,
  X,
  ExternalLink,
  Download,
  Share2,
  Bookmark,
  BookOpen,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { chartData } from './chartData';
import { ChartDetail } from './types';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const renderLegend = (legend: ChartDetail['legend']) => {
  return (
    <div className="bg-[#F5F5F0] p-8 rounded-[32px] border border-[#1A1A1A]/5 shadow-sm">
      <h5 className="text-xs font-bold uppercase tracking-widest text-[#5A5A40] mb-6">{legend.title}</h5>
      <div className="flex flex-wrap items-end gap-8">
        {legend.items.map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-3">
            {legend.type === 'color' && (
              <div className="w-10 h-10 rounded-xl shadow-inner" style={{ backgroundColor: item.color }} />
            )}
            {legend.type === 'size' && (
              <div className="rounded-full bg-[#5A5A40]/20 border border-[#5A5A40]" style={{ width: item.size, height: item.size }} />
            )}
            {legend.type === 'height' && (
              <div className="w-5 bg-[#5A5A40] rounded-t-md" style={{ height: item.height }} />
            )}
            {legend.type === 'icon' && (
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#5A5A40] shadow-sm border border-[#1A1A1A]/5">
                {item.icon}
              </div>
            )}
            {legend.type === 'line' && (
              <div className="h-1.5 w-16 rounded-full" style={{ backgroundColor: item.color }} />
            )}
            {legend.type === 'density' && (
              <div className="w-6 h-6 rounded-md" style={{ backgroundColor: item.color }} />
            )}
            <span className="text-[11px] font-bold text-[#1A1A1A]/40 uppercase tracking-tighter">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredCharts = useMemo(() => {
    return chartData.filter(chart => 
      chart.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chart.definition.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-[#FDFDFB]">
      {/* Premium Header */}
      <header className="px-6 pt-32 pb-24 md:px-12 lg:px-24 bg-[#FDFDFB] relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] pointer-events-none">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="400" cy="0" r="400" fill="none" stroke="#1A1A1A" strokeWidth="1" />
            <circle cx="400" cy="0" r="300" fill="none" stroke="#1A1A1A" strokeWidth="1" />
            <circle cx="400" cy="0" r="200" fill="none" stroke="#1A1A1A" strokeWidth="1" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="space-y-10 max-w-4xl">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-[#1A1A1A] rounded-[24px] flex items-center justify-center text-white shadow-2xl">
                  <Globe className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-[0.5em] text-[#5A5A40]">Cartographic Encyclopedia</div>
                  <div className="text-xs font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Edition 2026 • Vol. 01</div>
                </div>
              </div>
              
              <h1 className="text-7xl md:text-9xl font-serif font-light tracking-tighter leading-[0.85]">
                地理空间型 <br />
                <span className="italic text-[#5A5A40]">可视化全书</span>
              </h1>
              
              <p className="text-[#1A1A1A]/50 max-w-2xl text-2xl font-light leading-relaxed">
                一份深度解析地理空间数据表达艺术的专业指南。从技术原理到实战案例，助您精准选择最契合业务场景的可视化方案。
              </p>
            </div>

            {/* Quick Stats / Info */}
            <div className="hidden xl:flex gap-12 border-l border-[#1A1A1A]/10 pl-12 py-4">
              <div className="space-y-2">
                <div className="text-4xl font-serif">{chartData.length}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">Chart Types</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-serif">24+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">Case Studies</div>
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="mt-20 flex flex-col md:flex-row gap-6">
            <div className="relative flex-grow group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A1A1A]/30 group-focus-within:text-[#5A5A40] transition-colors" />
              <input 
                type="text" 
                placeholder="搜索图表类型、定义或应用场景..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#1A1A1A]/5 rounded-[32px] py-6 pl-16 pr-8 text-lg focus:outline-none focus:ring-4 focus:ring-[#5A5A40]/5 focus:border-[#5A5A40]/20 transition-all shadow-sm"
              />
            </div>
            <button className="px-10 py-6 bg-[#1A1A1A] text-white rounded-[32px] font-bold uppercase tracking-widest text-xs hover:bg-[#5A5A40] transition-all flex items-center justify-center gap-4 shadow-xl">
              <Filter className="w-4 h-4" />
              <span>筛选分类</span>
            </button>
          </div>
        </div>
      </header>

      {/* Grid */}
      <main className="px-6 py-32 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredCharts.map((chart, index) => (
              <motion.div
                key={chart.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={`/chart/${chart.id}`}>
                  <div className="group bg-white rounded-[56px] p-12 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all cursor-pointer border border-[#1A1A1A]/5 flex flex-col h-full relative overflow-hidden">
                    {/* Index Number */}
                    <div className="absolute top-12 right-12 text-[10px] font-black opacity-10 tracking-[0.3em]">
                      0{index + 1}
                    </div>

                    <div className="w-20 h-20 rounded-[32px] bg-[#FDFDFB] border border-[#1A1A1A]/5 flex items-center justify-center text-[#5A5A40] mb-12 group-hover:bg-[#5A5A40] group-hover:text-white group-hover:scale-110 transition-all duration-500">
                      {chart.icon}
                    </div>
                    
                    <div className="space-y-6 flex-grow">
                      <h3 className="text-4xl font-serif tracking-tight leading-tight group-hover:text-[#5A5A40] transition-colors">
                        {chart.title.split('(')[0]}
                      </h3>
                      <p className="text-[#1A1A1A]/40 text-base leading-relaxed line-clamp-3 font-light">
                        {chart.definition}
                      </p>
                    </div>

                    <div className="mt-12 pt-10 border-t border-[#1A1A1A]/5 flex items-center justify-between">
                      <div className="flex items-center gap-3 text-[#5A5A40] text-[10px] font-black uppercase tracking-[0.2em]">
                        <span>Explore Detail</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-3 transition-transform" />
                      </div>
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-[#F5F5F0]" />
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

const VisualSimulation = ({ type }: { type: string }) => {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-[#FDFDFB] rounded-[48px] border border-[#1A1A1A]/5 shadow-[inset_0_2px_20px_rgba(0,0,0,0.02)] p-12">
      {/* Enhanced Base Map Background */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
        <svg viewBox="0 0 800 500" className="w-full h-full">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Stylized World Outline */}
          <path 
            d="M120,150 Q150,120 200,140 T300,130 T400,160 T500,140 T600,170 T700,150 L720,300 Q680,350 600,330 T450,360 T300,340 T150,370 Z" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1" 
            strokeDasharray="4 4"
          />
          <path 
            d="M250,200 Q280,180 320,210 T400,200 T480,220 T550,200" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="0.5" 
          />
        </svg>
      </div>

      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {type === 'choropleth' && (
          <div className="relative w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 600 400" className="w-full h-full drop-shadow-2xl">
              {[
                "M100,100 L200,80 L220,150 L120,170 Z",
                "M200,80 L350,70 L380,140 L220,150 Z",
                "M350,70 L500,90 L480,180 L380,140 Z",
                "M120,170 L220,150 L240,250 L140,280 Z",
                "M220,150 L380,140 L410,240 L240,250 Z",
                "M380,140 L480,180 L450,280 L410,240 Z",
                "M140,280 L240,250 L260,350 L160,380 Z",
                "M240,250 L410,240 L430,340 L260,350 Z",
                "M410,240 L450,280 L420,370 L430,340 Z"
              ].map((d, i) => {
                const colors = ['#F0F9E8', '#BAE4BC', '#7BCCC4', '#43A2CA', '#0868AC'];
                const color = colors[Math.floor(Math.random() * colors.length)];
                return (
                  <motion.path
                    key={i}
                    d={d}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    className="cursor-pointer hover:brightness-110 transition-all"
                    whileHover={{ scale: 1.02, zIndex: 10 }}
                  />
                );
              })}
            </svg>
            <div className="absolute top-0 left-0 bg-white/90 backdrop-blur-md p-6 rounded-[32px] border border-[#1A1A1A]/5 shadow-xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-[#0868AC]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#5A5A40]">区域密度分析</span>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-serif">84.2%</div>
                <div className="text-[10px] text-[#1A1A1A]/40 uppercase tracking-tighter">核心增长区分布强度</div>
              </div>
            </div>
          </div>
        )}

        {type === 'bubble-map' && (
          <div className="relative w-full h-full">
            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
              <motion.path 
                d="M 160,150 Q 300,100 400,100 T 560,250" 
                fill="none" stroke="#5A5A40" strokeWidth="1" strokeDasharray="5 5"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2 }}
              />
              <motion.path 
                d="M 400,100 Q 450,250 320,350" 
                fill="none" stroke="#5A5A40" strokeWidth="1" strokeDasharray="5 5"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.5 }}
              />
            </svg>
            {[
              { x: '20%', y: '30%', s: 60, label: '纽约', val: '8.4M', color: '#5A5A40' },
              { x: '50%', y: '20%', s: 100, label: '上海', val: '24.8M', color: '#7A7A48' },
              { x: '70%', y: '50%', s: 140, label: '东京', val: '37.4M', color: '#5A5A40' },
              { x: '40%', y: '70%', s: 80, label: '伦敦', val: '8.9M', color: '#4A4A30' },
              { x: '80%', y: '30%', s: 50, label: '巴黎', val: '2.1M', color: '#5A5A40' },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1, type: 'spring', damping: 12 }}
                className="absolute flex flex-col items-center justify-center group"
                style={{ left: p.x, top: p.y, transform: 'translate(-50%, -50%)' }}
              >
                <div className="relative">
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }}
                    className="rounded-full opacity-20 absolute inset-0"
                    style={{ backgroundColor: p.color }}
                  />
                  <div 
                    className="rounded-full border-2 shadow-lg backdrop-blur-[2px] transition-all duration-500 group-hover:scale-110"
                    style={{ 
                      width: p.s, 
                      height: p.s, 
                      backgroundColor: `${p.color}33`, 
                      borderColor: p.color 
                    }}
                  />
                </div>
                <div className="mt-4 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-2xl border border-[#1A1A1A]/5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-[11px] font-bold text-[#1A1A1A]">{p.label}</div>
                  <div className="text-[10px] text-[#5A5A40] font-mono">{p.val}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {type === 'bar-map' && (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="flex items-end gap-12 h-2/3 perspective-[1000px]">
              {[
                { h: 80, label: 'A', val: '120', color: '#5A5A40' },
                { h: 160, label: 'B', val: '240', color: '#7A7A48' },
                { h: 110, label: 'C', val: '160', color: '#5A5A40' },
                { h: 280, label: 'D', val: '400', color: '#4A4A30' },
                { h: 200, label: 'E', val: '300', color: '#5A5A40' },
              ].map((p, i) => (
                <div key={i} className="flex flex-col items-center gap-4 group">
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: p.h, opacity: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                    className="w-16 relative shadow-2xl rounded-t-2xl transition-all duration-500 group-hover:brightness-110"
                    style={{ 
                      backgroundColor: p.color,
                      transform: 'rotateX(10deg)'
                    }}
                  >
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#1A1A1A] text-white text-[10px] px-3 py-1.5 rounded-full font-mono shadow-xl opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                      {p.val}
                    </div>
                    {/* Texture/Glow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-t-2xl" />
                  </motion.div>
                  <div className="text-center">
                    <div className="text-xs font-bold text-[#1A1A1A]">{p.label}区</div>
                    <div className="text-[10px] text-[#5A5A40] font-mono opacity-40">INDEX: {p.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'dot-map' && (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="relative w-4/5 h-4/5">
              {/* Heatmap Glow Background */}
              <div className="absolute inset-0 overflow-hidden rounded-full blur-[80px] opacity-20 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-[#5A5A40] rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-[#7A7A48] rounded-full" />
              </div>
              
              <div className="grid grid-cols-20 gap-1.5 w-full h-full">
                {Array.from({ length: 400 }).map((_, i) => {
                  const isActive = Math.random() > 0.7;
                  return (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: isActive ? 1 : 0.2, opacity: isActive ? 1 : 0.1 }}
                      transition={{ delay: (i % 20) * 0.02 + Math.floor(i / 20) * 0.02 }}
                      className="w-2 h-2 rounded-full bg-[#5A5A40]"
                    />
                  );
                })}
              </div>
              
              <div className="absolute -bottom-8 -right-8 bg-[#1A1A1A] text-white p-8 rounded-[40px] shadow-2xl max-w-[280px]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-3 h-3 rounded-full bg-[#5A5A40] animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">实时分布密度</span>
                </div>
                <p className="text-xs text-white/40 leading-relaxed font-light">
                  每个点代表 <span className="text-white font-bold">500+</span> 活跃终端。当前区域显示出极高的空间聚集特征。
                </p>
              </div>
            </div>
          </div>
        )}

        {type === 'isopleth' && (
          <div className="relative w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 500 500" className="w-full h-full max-w-[500px]">
              <defs>
                <radialGradient id="isopleth-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#5A5A40" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#5A5A40" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="250" cy="250" r="200" fill="url(#isopleth-grad)" />
              {[1, 2, 3, 4, 5, 6].map((r) => (
                <g key={r}>
                  <motion.path
                    d={`M ${250 - r * 30},250 A ${r * 30},${r * 25} 0 1,1 ${250 + r * 30},250 A ${r * 30},${r * 25} 0 1,1 ${250 - r * 30},250`}
                    fill="none"
                    stroke="#5A5A40"
                    strokeWidth={1.5}
                    strokeDasharray={r % 2 === 0 ? "none" : "8 4"}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 - r * 0.1 }}
                    transition={{ duration: 2.5, delay: r * 0.2 }}
                  />
                  <text 
                    x={250 + r * 30} y="250" 
                    className="text-[12px] fill-[#5A5A40] font-mono font-bold"
                    dominantBaseline="middle"
                  >
                    {15 + r * 5}hPa
                  </text>
                </g>
              ))}
            </svg>
            <div className="absolute top-12 right-12 text-right space-y-2">
              <div className="text-sm font-bold text-[#5A5A40] uppercase tracking-widest">气压梯度模拟</div>
              <div className="text-xs text-[#1A1A1A]/40 italic">等值线越密集，梯度变化越剧烈</div>
            </div>
          </div>
        )}

        {type === 'point-map' && (
          <div className="relative w-full h-full">
            {/* Radar Scan Effect */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-tr from-[#5A5A40]/5 to-transparent rounded-full pointer-events-none"
            />
            
            {[
              { x: '25%', y: '35%', label: '旗舰店', type: 'Retail', status: 'Active' },
              { x: '65%', y: '25%', label: '物流中心', type: 'Logistics', status: 'Warning' },
              { x: '45%', y: '75%', label: '研发总部', type: 'Office', status: 'Active' },
              { x: '85%', y: '55%', label: '体验店', type: 'Retail', status: 'Offline' },
              { x: '15%', y: '65%', label: '分拨点', type: 'Logistics', status: 'Active' },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.15, type: 'spring' }}
                className="absolute group cursor-pointer"
                style={{ left: p.x, top: p.y }}
              >
                <div className="relative">
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                    className="absolute inset-0 rounded-full bg-[#5A5A40]"
                  />
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-xl transition-transform group-hover:scale-125 ${p.status === 'Warning' ? 'bg-amber-600' : p.status === 'Offline' ? 'bg-rose-600' : 'bg-[#5A5A40]'}`}>
                    <MapPin className="w-5 h-5" />
                  </div>
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 whitespace-nowrap bg-white p-4 rounded-2xl border border-[#1A1A1A]/5 shadow-2xl opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 z-50">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-2 h-2 rounded-full ${p.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <span className="text-xs font-bold text-[#1A1A1A]">{p.label}</span>
                  </div>
                  <div className="text-[10px] text-[#5A5A40] uppercase tracking-widest font-bold">{p.type} • {p.status}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {type === '3d-column' && (
          <div className="relative w-full h-full flex items-center justify-center perspective-[2000px]">
            <div className="flex items-end gap-8 transform rotateX-[55deg] rotateZ-[-25deg] translate-y-20">
              {/* Grid Floor */}
              <div className="absolute inset-[-100px] opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#5A5A40 1px, transparent 1px), linear-gradient(90deg, #5A5A40 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              
              {[
                { h: 120, val: '1.2B', color: '#5A5A40' },
                { h: 200, val: '2.5B', color: '#7A7A48' },
                { h: 100, val: '0.8B', color: '#5A5A40' },
                { h: 320, val: '4.7B', color: '#4A4A30' },
                { h: 180, val: '1.9B', color: '#5A5A40' },
              ].map((p, i) => (
                <div key={i} className="flex flex-col items-center gap-8 group">
                  <div className="transform rotateX-[-55deg] rotateZ-[25deg] text-xs font-mono font-bold text-[#5A5A40] mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    {p.val}
                  </div>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: p.h }}
                    transition={{ delay: i * 0.1, duration: 1, ease: "backOut" }}
                    className="w-16 relative shadow-[20px_20px_40px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover:scale-x-110"
                    style={{ 
                      transformStyle: 'preserve-3d',
                      backgroundColor: p.color
                    }}
                  >
                    {/* 3D Sides */}
                    <div className="absolute top-0 left-0 w-full h-16 bg-white/20 origin-top transform rotateX-[-90deg]" />
                    <div className="absolute top-0 right-0 w-16 h-full bg-black/20 origin-right transform rotateY-[90deg]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10" />
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'cartogram' && (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="grid grid-cols-6 grid-rows-6 gap-2 w-4/5 h-4/5">
              {Array.from({ length: 36 }).map((_, i) => {
                const weight = Math.random();
                return (
                  <motion.div
                    key={i}
                    animate={{ 
                      scale: [1, weight * 1.8 + 0.2, 1],
                      backgroundColor: weight > 0.7 ? ["#5A5A40", "#7A7A48", "#5A5A40"] : ["#F5F5F0", "#E5E5E0", "#F5F5F0"],
                      borderRadius: ["12px", "48px", "12px"]
                    }}
                    transition={{ duration: 5 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
                    className="border border-[#5A5A40]/10 flex items-center justify-center shadow-sm"
                  >
                    {weight > 0.8 && <span className="text-[10px] font-bold text-white opacity-40">MAX</span>}
                  </motion.div>
                );
              })}
            </div>
            <div className="absolute top-12 left-12 max-w-[320px] bg-[#1A1A1A] text-white p-10 rounded-[48px] shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <Box className="w-6 h-6 text-[#5A5A40]" />
                <span className="text-xs font-bold uppercase tracking-[0.3em]">统计权重变形</span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed font-light italic">
                “地理边界在数据面前发生了扭曲。这里的面积不再是领土，而是<span className="text-white font-bold">影响力</span>的量化体现。”
              </p>
            </div>
          </div>
        )}

        {type === 'proportional-symbol' && (
          <div className="flex gap-20 items-center justify-center w-full h-full">
            {[
              { icon: <Box className="w-20 h-20" />, label: '矿产资源', val: '高储量', s: 1.3, color: '#5A5A40' },
              { icon: <Navigation className="w-12 h-12" />, label: '森林覆盖', val: '中等', s: 0.8, color: '#7A7A48' },
              { icon: <Layers className="w-24 h-24" />, label: '水利枢纽', val: '极高', s: 1.6, color: '#4A4A30' },
            ].map((p, i) => (
              <motion.div 
                key={i}
                animate={{ 
                  y: [0, -20, 0],
                  scale: [1, p.s, 1]
                }} 
                transition={{ repeat: Infinity, duration: 4, delay: i * 0.8, ease: "easeInOut" }} 
                className="flex flex-col items-center gap-8 group"
              >
                <div className="relative">
                  <div className="absolute inset-0 blur-2xl opacity-20 scale-150" style={{ backgroundColor: p.color }} />
                  <div className="relative z-10 bg-white p-10 rounded-[48px] shadow-2xl border border-[#1A1A1A]/5 text-[#5A5A40] transition-transform group-hover:rotate-6">
                    {p.icon}
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-sm font-bold text-[#1A1A1A] tracking-tight">{p.label}</div>
                  <div className="inline-block px-4 py-1 bg-[#5A5A40]/10 text-[#5A5A40] text-[10px] font-bold rounded-full uppercase tracking-widest">
                    {p.val}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const DataExample = ({ type }: { type: string }) => {
  const examples: Record<string, any> = {
    choropleth: [
      { region_id: "CN-11", region_name: "北京", value: 85.5, unit: "%" },
      { region_id: "CN-31", region_name: "上海", value: 92.1, unit: "%" },
    ],
    'bubble-map': [
      { city: "上海", lat: 31.23, lng: 121.47, population: 24800000, category: "一线" },
      { city: "东京", lat: 35.68, lng: 139.65, population: 37400000, category: "超大" },
    ],
    'bar-map': [
      { location: "A区", energy_usage: 450, carbon_emission: 120 },
      { location: "B区", energy_usage: 680, carbon_emission: 210 },
    ],
    'dot-map': [
      { event_id: "E001", lat: 39.9, lng: 116.4, type: "crime_report" },
      { event_id: "E002", lat: 39.91, lng: 116.42, type: "crime_report" },
    ],
    isopleth: [
      { station_id: "S01", lat: 30.5, lng: 114.3, temperature: 28.5 },
      { station_id: "S02", lat: 30.6, lng: 114.4, temperature: 29.2 },
    ],
    'point-map': [
      { id: "P01", name: "中心医院", category: "Medical", lat: 31.2, lng: 121.5 },
      { id: "P02", name: "中央公园", category: "Park", lat: 31.22, lng: 121.52 },
    ],
    '3d-column': [
      { region: "East", gdp: 45000, growth: 5.2 },
      { region: "West", gdp: 21000, growth: 3.8 },
    ],
    cartogram: [
      { country: "China", actual_area: 9.6, population_weight: 1.4, scaled_area: 140 },
      { country: "Canada", actual_area: 9.9, population_weight: 0.03, scaled_area: 4 },
    ],
    'proportional-symbol': [
      { site: "Site A", resource_type: "Mining", capacity: 5000, status: "Active" },
      { site: "Site B", resource_type: "Forest", capacity: 2000, status: "Protected" },
    ],
  };

  const data = examples[type] || [];

  return (
    <div className="bg-[#1A1A1A] rounded-[40px] p-10 text-white font-mono text-sm overflow-x-auto">
      <div className="flex items-center gap-3 mb-6 text-[#5A5A40]">
        <Database className="w-5 h-5" />
        <span className="text-xs font-bold uppercase tracking-widest">典型数据结构示例 (JSON)</span>
      </div>
      <pre className="text-white/70 leading-relaxed">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
};

function ChartDetailView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const chart = chartData.find(c => c.id === id);

  if (!chart) return <div className="p-24 text-center font-serif text-4xl">Chart not found</div>;

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A]">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 h-24 bg-white/80 backdrop-blur-md border-b border-[#1A1A1A]/5 z-50 px-6 md:px-12 flex items-center justify-between">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest hover:text-[#5A5A40] transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
          <span>返回目录</span>
        </button>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-20 hidden md:block">Geospatial Encyclopedia</span>
          <div className="w-10 h-10 bg-[#5A5A40] rounded-xl flex items-center justify-center text-white">
            {chart.icon}
          </div>
        </div>
      </nav>

        {/* Hero Section - "The Big Chart" Visual */}
        <section className="pt-24 min-h-[85vh] flex flex-col items-center justify-center px-6 bg-[#FDFDFB] relative overflow-hidden">
          {/* Abstract Background Elements */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#1A1A1A 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 max-w-6xl mx-auto w-full"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
              <div className="text-left">
                <div className="inline-flex items-center gap-4 px-6 py-2 bg-[#5A5A40]/10 rounded-full border border-[#5A5A40]/20 mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#5A5A40] animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#5A5A40]">Ref. ID: {chart.id.toUpperCase()} • v2.6</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-serif font-light tracking-tighter leading-[0.85]">
                  {chart.title.split('(')[0]} <br />
                  <span className="italic text-[#5A5A40]">{chart.title.split('(')[1]?.replace(')', '')}</span>
                </h1>
              </div>
              <div className="hidden lg:block text-right space-y-4">
                <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-20">Simulation Parameters</div>
                <div className="flex gap-4 justify-end">
                  {['Realtime', 'GPU Accel', 'High Precision'].map(tag => (
                    <div key={tag} className="px-3 py-1 border border-[#1A1A1A]/10 rounded text-[9px] font-bold uppercase tracking-widest opacity-40">{tag}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Large Visual Simulation with "Control Panel" UI */}
            <div className="relative group">
              <div className="w-full h-[500px] md:h-[700px] rounded-[64px] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-[#1A1A1A]/5">
                <VisualSimulation type={chart.id} />
              </div>
              
              {/* Simulation Overlay UI */}
              <div className="absolute top-8 right-8 flex flex-col gap-4">
                <div className="bg-white/90 backdrop-blur-md p-6 rounded-[32px] border border-[#1A1A1A]/5 shadow-xl min-w-[200px]">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40]">Live Metrics</span>
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] text-[#1A1A1A]/40 uppercase">Rendering</span>
                      <span className="text-sm font-mono font-bold">14.2ms</span>
                    </div>
                    <div className="w-full h-1 bg-[#F5F5F0] rounded-full overflow-hidden">
                      <motion.div animate={{ width: ['20%', '80%', '40%'] }} transition={{ duration: 4, repeat: Infinity }} className="h-full bg-[#5A5A40]" />
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] text-[#1A1A1A]/40 uppercase">Data Points</span>
                      <span className="text-sm font-mono font-bold">1,240</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-8 left-8 flex gap-4">
                <button className="px-6 py-3 bg-[#1A1A1A] text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#5A5A40] transition-all flex items-center gap-3">
                  <Zap className="w-4 h-4" />
                  <span>重新生成仿真</span>
                </button>
                <button className="px-6 py-3 bg-white/90 backdrop-blur-md text-[#1A1A1A] rounded-2xl text-[10px] font-bold uppercase tracking-widest border border-[#1A1A1A]/5 hover:bg-white transition-all flex items-center gap-3">
                  <Layers className="w-4 h-4" />
                  <span>切换图层</span>
                </button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Content Sections */}
        <main className="max-w-7xl mx-auto px-6 py-32 space-y-48">
          
          {/* Visual Anatomy Section */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-[#5A5A40]">
                  <Target className="w-10 h-10" />
                  <h4 className="font-bold uppercase tracking-[0.4em] text-xs">Visual Anatomy</h4>
                </div>
                <h2 className="text-5xl font-serif leading-tight">解构视觉编码：<br />如何构建专业的{chart.title.split('(')[0]}</h2>
                <p className="text-xl text-[#1A1A1A]/60 font-light leading-relaxed">
                  每一个视觉元素都承载着特定的信息维度。理解这些“解剖结构”是进行有效空间叙事的基础。
                </p>
              </div>
              <div className="space-y-6">
                {[
                  { title: '空间基准 (Spatial Base)', desc: '地理底图的抽象程度直接影响读者的认知负荷。' },
                  { title: '视觉变量 (Visual Variables)', desc: '颜色、大小、形状或高度是编码数据的核心手段。' },
                  { title: '上下文标注 (Contextual Annotation)', desc: '文字、图例和辅助线为抽象数据提供现实世界的锚点。' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="text-2xl font-serif text-[#5A5A40] opacity-30 group-hover:opacity-100 transition-opacity">0{i+1}</div>
                    <div className="space-y-2">
                      <h5 className="text-lg font-bold tracking-tight">{item.title}</h5>
                      <p className="text-sm text-[#1A1A1A]/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="bg-[#F5F5F0] p-16 rounded-[80px] relative">
                <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1A1A1A 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
                <div className="relative z-10 grid grid-cols-2 gap-8">
                  <div className="aspect-square bg-white rounded-[40px] shadow-xl flex flex-col items-center justify-center p-8 text-center gap-4 border border-[#1A1A1A]/5">
                    <div className="w-16 h-16 rounded-2xl bg-[#5A5A40]/10 flex items-center justify-center text-[#5A5A40]">
                      <Layers className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest">多维图层叠加</span>
                  </div>
                  <div className="aspect-square bg-[#1A1A1A] rounded-[40px] shadow-xl flex flex-col items-center justify-center p-8 text-center gap-4 text-white">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white">
                      <Navigation className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest">动态视角控制</span>
                  </div>
                  <div className="col-span-2 bg-[#5A5A40] rounded-[40px] p-10 text-white flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="text-2xl font-serif italic">Expert Design Tip</div>
                      <p className="text-xs text-white/60">优先考虑数据的“信噪比”，减少不必要的装饰性元素。</p>
                    </div>
                    <Lightbulb className="w-12 h-12 opacity-40" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Definition & Legend */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-7 space-y-12">
            <section>
              <div className="flex items-center gap-4 mb-8 text-[#5A5A40]">
                <div className="w-10 h-10 rounded-full bg-[#5A5A40]/10 flex items-center justify-center">
                  <Info className="w-5 h-5" />
                </div>
                <h4 className="font-bold uppercase tracking-[0.3em] text-xs">概念深度定义</h4>
              </div>
              <p className="text-4xl font-serif leading-[1.3] text-[#1A1A1A] mb-10">
                {chart.definition}
              </p>
              <div className="p-10 bg-[#F5F5F0] rounded-[40px] border-l-[12px] border-[#5A5A40] shadow-sm mb-12">
                <div className="flex items-center gap-3 mb-4 text-[#5A5A40]">
                  <Zap className="w-5 h-5" />
                  <span className="text-sm font-bold uppercase tracking-widest">技术实现要点</span>
                </div>
                <p className="text-lg text-[#1A1A1A]/70 leading-relaxed italic font-light">
                  {chart.technicalNote}
                </p>
              </div>

              {/* Data Example Section */}
              <DataExample type={chart.id} />
            </section>
          </div>
          <div className="lg:col-span-5">
            <section className="sticky top-32">
              <div className="flex items-center gap-4 mb-8 text-[#5A5A40]">
                <div className="w-10 h-10 rounded-full bg-[#5A5A40]/10 flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="font-bold uppercase tracking-[0.3em] text-xs">图例参考示例</h4>
              </div>
              {renderLegend(chart.legend)}
              <div className="mt-8 p-6 bg-[#1A1A1A] rounded-[32px] text-white/60 text-xs leading-relaxed">
                <p>注：图例展示了该图表类型在标准比例下的视觉编码逻辑。在实际应用中，应根据数据分布动态调整比例尺。</p>
              </div>
            </section>
          </div>
        </div>

        {/* Pros & Cons */}
        <section className="space-y-16">
          <div className="text-center max-w-2xl mx-auto">
            <h4 className="font-bold uppercase tracking-[0.4em] text-xs text-[#5A5A40] mb-4">优劣势深度评估</h4>
            <h2 className="text-5xl font-serif">权衡视觉表达与数据精度</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-emerald-700">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-bold uppercase tracking-[0.3em] text-sm">核心优势</h4>
              </div>
              <div className="space-y-6">
                {chart.pros.map((pro, i) => (
                  <div key={i} className="bg-emerald-50/30 p-10 rounded-[40px] border border-emerald-100/50 hover:bg-emerald-50/50 transition-colors">
                    <span className="text-xs font-black text-emerald-700/40 uppercase tracking-[0.2em] mb-4 block">{pro.category}</span>
                    <p className="text-xl text-emerald-900/80 leading-relaxed font-serif">{pro.content}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-rose-700">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center">
                  <XCircle className="w-6 h-6" />
                </div>
                <h4 className="font-bold uppercase tracking-[0.3em] text-sm">局限性与挑战</h4>
              </div>
              <div className="space-y-6">
                {chart.cons.map((con, i) => (
                  <div key={i} className="bg-rose-50/30 p-10 rounded-[40px] border border-rose-100/50 hover:bg-rose-50/50 transition-colors">
                    <span className="text-xs font-black text-rose-700/40 uppercase tracking-[0.2em] mb-4 block">{con.category}</span>
                    <p className="text-xl text-rose-900/80 leading-relaxed font-serif">{con.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Scenarios */}
        <section>
          <div className="flex items-center gap-4 mb-16 text-[#5A5A40]">
            <div className="w-12 h-12 rounded-2xl bg-[#5A5A40]/10 flex items-center justify-center">
              <Navigation className="w-6 h-6" />
            </div>
            <h4 className="font-bold uppercase tracking-[0.3em] text-sm">实战应用场景</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chart.scenarios.map((s, i) => (
              <div key={i} className="group p-12 bg-[#F5F5F0] rounded-[48px] border border-transparent hover:border-[#5A5A40]/20 hover:bg-white hover:shadow-xl transition-all duration-500">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#5A5A40] mb-8 group-hover:bg-[#5A5A40] group-hover:text-white transition-colors">
                  <ArrowRight className="w-6 h-6" />
                </div>
                <h5 className="text-2xl font-serif mb-4 text-[#5A5A40]">{s.field}</h5>
                <p className="text-base text-[#1A1A1A]/50 leading-relaxed font-light">{s.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Case Study */}
        <section className="bg-[#F5F5F0] p-12 md:p-24 rounded-[80px] border border-[#1A1A1A]/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48 opacity-50" />
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-16 text-[#5A5A40]">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="font-bold uppercase tracking-[0.3em] text-sm">深度案例研究</h4>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <h5 className="text-5xl font-serif mb-8 leading-tight">{chart.caseStudy.title}</h5>
                <div className="h-1.5 w-24 bg-[#5A5A40] rounded-full" />
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="space-y-4">
                  <span className="text-xs font-black text-[#5A5A40]/40 uppercase tracking-[0.3em] block">业务背景</span>
                  <p className="text-lg text-[#1A1A1A]/70 leading-relaxed font-light">{chart.caseStudy.context}</p>
                </div>
                <div className="space-y-4">
                  <span className="text-xs font-black text-[#5A5A40]/40 uppercase tracking-[0.3em] block">解决方案</span>
                  <p className="text-lg text-[#1A1A1A]/70 leading-relaxed font-light">{chart.caseStudy.solution}</p>
                </div>
                <div className="space-y-4">
                  <span className="text-xs font-black text-[#5A5A40]/40 uppercase tracking-[0.3em] block">核心影响</span>
                  <p className="text-lg text-[#1A1A1A]/70 leading-relaxed font-light">{chart.caseStudy.impact}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How to Read & Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-4">
            <section className="sticky top-32">
              <div className="flex items-center gap-4 mb-8 text-[#5A5A40]">
                <div className="w-10 h-10 rounded-full bg-[#5A5A40]/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h4 className="font-bold uppercase tracking-[0.3em] text-xs">图表阅读指南</h4>
              </div>
              <div className="space-y-6">
                <div className="p-8 bg-white rounded-[32px] border border-[#1A1A1A]/5 shadow-sm">
                  <h5 className="text-lg font-serif mb-4">视觉编码逻辑</h5>
                  <ul className="space-y-4 text-sm text-[#1A1A1A]/60 leading-relaxed">
                    <li className="flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40] mt-1.5 shrink-0" />
                      <span>观察<strong>{chart.legend.title}</strong>的分布，识别高值聚集区。</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40] mt-1.5 shrink-0" />
                      <span>注意地理边界处的突变或连续过渡。</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40] mt-1.5 shrink-0" />
                      <span>结合<strong>技术实现要点</strong>理解数据的归一化背景。</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
          <div className="lg:col-span-8">
            <section className="bg-[#1A1A1A] text-white p-16 md:p-24 rounded-[80px] shadow-2xl relative overflow-hidden">
              {/* Decorative Grid */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              </div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 text-[#5A5A40]">
                      <Lightbulb className="w-10 h-10" />
                      <h4 className="font-bold uppercase tracking-[0.4em] text-xs text-white/40">Expert Design Principles</h4>
                    </div>
                    <h2 className="text-5xl font-serif max-w-xl">专家级设计原则与实战技巧</h2>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                  {chart.principles.map((p, i) => (
                    <div key={i} className="group space-y-6">
                      <div className="text-5xl font-serif text-[#5A5A40] opacity-30 group-hover:opacity-100 transition-opacity duration-700">0{i+1}</div>
                      <div className="space-y-3">
                        <h5 className="text-xl font-serif text-white/90">{p.title}</h5>
                        <p className="text-base text-white/40 leading-relaxed font-light">{p.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-32 md:px-12 lg:px-24 bg-[#F5F5F0] text-center border-t border-[#1A1A1A]/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
          <div className="w-16 h-16 bg-[#5A5A40] rounded-[24px] flex items-center justify-center text-white shadow-xl shadow-[#5A5A40]/20">
            <Map className="w-8 h-8" />
          </div>
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.6em] font-black text-[#5A5A40]">
              Geospatial Visualization Encyclopedia
            </p>
            <p className="text-[11px] text-[#1A1A1A]/30 uppercase tracking-[0.2em]">
              Professional Reference Guide • Edition 2026
            </p>
          </div>
          <div className="h-px w-24 bg-[#5A5A40]/20" />
          <p className="text-sm text-[#1A1A1A]/40 max-w-2xl leading-relaxed font-light">
            本指南旨在为数据分析师、UI/UX设计师及决策者提供专业的地理空间可视化参考。所有建议均基于信息可视化理论与行业最佳实践。
          </p>
          <button 
            onClick={() => navigate('/')}
            className="mt-8 px-10 py-4 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#5A5A40] transition-all hover:scale-105 active:scale-95"
          >
            返回全书目录
          </button>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chart/:id" element={<ChartDetailView />} />
      </Routes>
    </Router>
  );
}
