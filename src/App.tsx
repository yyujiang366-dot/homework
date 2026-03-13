import React, { useEffect } from 'react';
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
  BookOpen,
  ArrowLeft,
  Navigation,
  Layers,
  Circle,
  BarChart3,
  Dot,
  MapPin,
  Box,
  Layout as LayoutIcon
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
  return (
    <div className="min-h-screen bg-[#F5F5F0]">
      {/* Header */}
      <header className="px-6 py-24 md:px-12 lg:px-24 bg-white border-b border-[#1A1A1A]/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-[#5A5A40] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#5A5A40]/20">
              <Map className="w-7 h-7" />
            </div>
            <span className="text-sm font-black uppercase tracking-[0.4em] text-[#5A5A40]">Professional Reference</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif font-light tracking-tight mb-8 leading-[0.9]">
            地理空间型 <br />
            <span className="italic font-normal text-[#5A5A40]">可视化全书</span>
          </h1>
          <p className="text-[#1A1A1A]/60 max-w-3xl text-xl font-light leading-relaxed">
            一份深度解析地理空间数据表达艺术的专业指南。从技术原理到实战案例，助您精准选择最契合业务场景的可视化方案。
          </p>
        </div>
      </header>

      {/* Grid */}
      <main className="px-6 py-24 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {chartData.map((chart) => (
            <Link to={`/chart/${chart.id}`} key={chart.id}>
              <motion.div
                className="group bg-white rounded-[48px] p-12 shadow-sm hover:shadow-2xl transition-all cursor-pointer border border-transparent hover:border-[#5A5A40]/20 flex flex-col h-full relative overflow-hidden"
                whileHover={{ y: -12 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#F5F5F0] rounded-bl-[100px] -mr-8 -mt-8 group-hover:bg-[#5A5A40] transition-colors duration-500 opacity-50" />
                
                <div className="w-20 h-20 rounded-[32px] bg-[#F5F5F0] flex items-center justify-center text-[#5A5A40] mb-10 group-hover:bg-[#5A5A40] group-hover:text-white transition-all duration-500 relative z-10">
                  {chart.icon}
                </div>
                <h3 className="text-4xl font-serif mb-6 group-hover:text-[#5A5A40] transition-colors relative z-10">{chart.title}</h3>
                <p className="text-[#1A1A1A]/50 text-base leading-relaxed line-clamp-3 mb-12 flex-grow relative z-10">
                  {chart.definition}
                </p>
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-3 text-[#5A5A40] text-sm font-bold uppercase tracking-widest">
                    <span>深度解析</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-3 transition-transform" />
                  </div>
                  <div className="text-[11px] font-bold text-[#1A1A1A]/20 uppercase tracking-[0.2em]">
                    {chart.id.toUpperCase()}
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

const VisualSimulation = ({ type }: { type: string }) => {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-white/40 backdrop-blur-sm rounded-[48px] border border-[#1A1A1A]/5 shadow-inner p-12">
      {/* Base Map Outline Simulation */}
      <svg viewBox="0 0 800 500" className="w-full h-full opacity-10 absolute inset-0">
        <path d="M150,100 L250,80 L350,120 L450,90 L550,110 L650,130 L700,250 L600,350 L450,380 L300,420 L150,350 L100,250 Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M400,150 L500,180 L550,250 L500,320 L400,350 L350,280 Z" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {type === 'choropleth' && (
          <div className="relative w-3/4 h-3/4">
            <div className="grid grid-cols-8 gap-1 w-full h-full opacity-80">
              {Array.from({ length: 32 }).map((_, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.01 }}
                  className="aspect-square rounded-sm relative group"
                  style={{ backgroundColor: ['#F0F9E8', '#BAE4BC', '#7BCCC4', '#43A2CA', '#0868AC'][Math.floor(Math.random() * 5)] }}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 text-[8px] text-white font-bold transition-opacity">
                    {Math.floor(Math.random() * 100)}%
                  </div>
                </motion.div>
              ))}
            </div>
            {/* Annotations */}
            <div className="absolute top-4 left-4 bg-white/90 p-3 rounded-2xl shadow-sm border border-[#1A1A1A]/5 backdrop-blur-sm">
              <div className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-widest mb-1">数据解读</div>
              <div className="text-xs text-[#1A1A1A]/60">颜色深浅代表数值高低</div>
            </div>
          </div>
        )}

        {type === 'bubble-map' && (
          <div className="relative w-full h-full">
            {[
              { x: '20%', y: '30%', s: 40, label: '纽约', val: '8.4M' },
              { x: '50%', y: '20%', s: 80, label: '上海', val: '24.8M' },
              { x: '70%', y: '50%', s: 120, label: '东京', val: '37.4M' },
              { x: '40%', y: '70%', s: 60, label: '伦敦', val: '8.9M' },
              { x: '80%', y: '30%', s: 30, label: '巴黎', val: '2.1M' },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1, type: 'spring' }}
                className="absolute flex flex-col items-center justify-center"
                style={{ left: p.x, top: p.y, transform: 'translate(-50%, -50%)' }}
              >
                <div 
                  className="rounded-full bg-[#5A5A40]/40 border-2 border-[#5A5A40] backdrop-blur-sm mb-2"
                  style={{ width: p.s, height: p.s }}
                />
                <div className="text-center">
                  <div className="text-[10px] font-bold text-[#1A1A1A]">{p.label}</div>
                  <div className="text-[9px] text-[#5A5A40] font-mono">{p.val}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {type === 'bar-map' && (
          <div className="flex items-end gap-6 h-1/2">
            {[
              { h: 60, label: 'A', val: '120' },
              { h: 120, label: 'B', val: '240' },
              { h: 80, label: 'C', val: '160' },
              { h: 200, label: 'D', val: '400' },
              { h: 150, label: 'E', val: '300' },
            ].map((p, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="text-[10px] font-mono text-[#5A5A40]">{p.val}</div>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: p.h }}
                  transition={{ delay: i * 0.1 }}
                  className="w-10 bg-[#5A5A40] rounded-t-lg shadow-lg relative group"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1A1A1A] text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    Value: {p.val}
                  </div>
                </motion.div>
                <div className="text-[10px] font-bold text-[#1A1A1A]/40">{p.label}区</div>
              </div>
            ))}
          </div>
        )}

        {type === 'dot-map' && (
          <div className="relative w-3/4 h-3/4">
            <div className="grid grid-cols-12 gap-2 w-full h-full">
              {Array.from({ length: 144 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: Math.random() > 0.6 ? 1 : 0.05 }}
                  className="w-1.5 h-1.5 rounded-full bg-[#5A5A40]"
                />
              ))}
            </div>
            <div className="absolute bottom-4 right-4 bg-white/90 p-4 rounded-2xl shadow-sm border border-[#1A1A1A]/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#5A5A40]" />
                <span className="text-[10px] font-bold text-[#1A1A1A]">1个点 = 100个观测值</span>
              </div>
              <div className="text-[9px] text-[#1A1A1A]/40 leading-tight">
                点的疏密程度直接反映了<br />该现象在地理空间上的分布强度
              </div>
            </div>
          </div>
        )}

        {type === 'isopleth' && (
          <div className="relative w-3/4 h-3/4 flex items-center justify-center">
            <svg viewBox="0 0 400 400" className="w-full h-full text-[#5A5A40]">
              {[1, 2, 3, 4, 5].map((r) => (
                <g key={r}>
                  <motion.circle
                    cx="200" cy="200" r={r * 35}
                    fill="none" stroke="currentColor" strokeWidth="1.5"
                    strokeDasharray={r % 2 === 0 ? "none" : "4 4"}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: r * 0.2 }}
                  />
                  <text 
                    x={200 + r * 35} y="200" 
                    className="text-[10px] fill-[#5A5A40] font-mono"
                    dominantBaseline="middle"
                  >
                    {20 + r * 5}°C
                  </text>
                </g>
              ))}
            </svg>
            <div className="absolute top-0 right-0 text-right">
              <div className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-widest">等温线模拟</div>
              <div className="text-[9px] text-[#1A1A1A]/40 italic">数值相等的点连成线</div>
            </div>
          </div>
        )}

        {type === 'point-map' && (
          <div className="relative w-full h-full">
            {[
              { x: '30%', y: '40%', label: '中心医院', type: '医疗' },
              { x: '60%', y: '20%', label: '中央公园', type: '休闲' },
              { x: '50%', y: '70%', label: '火车站', type: '交通' },
              { x: '80%', y: '50%', label: '购物中心', type: '商业' },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                className="absolute flex items-center gap-3 bg-white/80 backdrop-blur-sm p-2 rounded-xl border border-[#1A1A1A]/5 shadow-sm"
                style={{ left: p.x, top: p.y }}
              >
                <div className="w-8 h-8 rounded-lg bg-[#5A5A40] flex items-center justify-center text-white">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-[#1A1A1A]">{p.label}</div>
                  <div className="text-[8px] text-[#5A5A40] uppercase tracking-widest">{p.type}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {type === '3d-column' && (
          <div className="flex items-end gap-4 perspective-[1000px] transform rotateX-[45deg] rotateZ-[-20deg]">
            {[
              { h: 100, val: '1.2B' },
              { h: 150, val: '2.5B' },
              { h: 80, val: '0.8B' },
              { h: 220, val: '4.7B' },
              { h: 130, val: '1.9B' },
            ].map((p, i) => (
              <div key={i} className="flex flex-col items-center gap-4">
                <div className="transform rotateX-[-45deg] rotateZ-[20deg] text-[10px] font-mono text-[#5A5A40] mb-4">{p.val}</div>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: p.h }}
                  className="w-12 bg-[#5A5A40] relative shadow-[15px_15px_30px_rgba(0,0,0,0.2)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="absolute top-0 left-0 w-full h-12 bg-[#7A7A48] origin-top transform rotateX-[-90deg]" />
                  <div className="absolute top-0 right-0 w-12 h-full bg-[#4A4A30] origin-right transform rotateY-[90deg]" />
                </motion.div>
              </div>
            ))}
          </div>
        )}

        {type === 'cartogram' && (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="grid grid-cols-4 grid-rows-4 gap-3 w-1/2 h-1/2">
              {Array.from({ length: 16 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    scale: [1, Math.random() * 1.5 + 0.5, 1],
                    borderRadius: ["8px", "24px", "8px"]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="bg-[#5A5A40]/30 border-2 border-[#5A5A40] flex items-center justify-center"
                >
                  <span className="text-[8px] font-bold text-[#5A5A40] opacity-40">Pop.</span>
                </motion.div>
              ))}
            </div>
            <div className="absolute top-12 left-12 max-w-[200px] bg-white/90 p-4 rounded-2xl border border-[#1A1A1A]/5 shadow-sm">
              <div className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-widest mb-2">变形逻辑说明</div>
              <div className="text-[9px] text-[#1A1A1A]/60 leading-relaxed">
                区域的面积不再代表真实的地理大小，而是根据其<span className="text-[#5A5A40] font-bold">统计权重</span>（如人口、GDP）进行缩放。
              </div>
            </div>
          </div>
        )}

        {type === 'proportional-symbol' && (
          <div className="flex gap-16 items-center">
            {[
              { icon: <Box className="w-16 h-16" />, label: '矿产资源', val: '高储量', s: 1.2 },
              { icon: <Navigation className="w-10 h-10" />, label: '森林覆盖', val: '中等', s: 0.8 },
              { icon: <Layers className="w-20 h-20" />, label: '水利枢纽', val: '极高', s: 1.5 },
            ].map((p, i) => (
              <motion.div 
                key={i}
                animate={{ scale: [1, p.s, 1] }} 
                transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }} 
                className="flex flex-col items-center gap-4"
              >
                <div className="text-[#5A5A40] bg-white p-6 rounded-[32px] shadow-lg border border-[#1A1A1A]/5">
                  {p.icon}
                </div>
                <div className="text-center">
                  <div className="text-[10px] font-bold text-[#1A1A1A]">{p.label}</div>
                  <div className="text-[9px] text-[#5A5A40] font-mono">{p.val}</div>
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
      <section className="pt-24 min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-[#F5F5F0] relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 gap-4">
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className="border border-[#1A1A1A] rounded-full" />
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-5xl mx-auto"
        >
          <div className="inline-flex items-center gap-4 px-6 py-2 bg-white rounded-full border border-[#1A1A1A]/5 shadow-sm mb-12">
            <span className="w-2 h-2 rounded-full bg-[#5A5A40] animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#5A5A40]">Technical Specification 0{chartData.indexOf(chart) + 1}</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-serif font-light tracking-tighter mb-8 leading-[0.85]">
            {chart.title.split('(')[0]} <br />
            <span className="italic text-[#5A5A40]">{chart.title.split('(')[1]?.replace(')', '')}</span>
          </h1>

          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {chart.dataRequirements.map((req, i) => (
              <span key={i} className="px-4 py-2 bg-[#1A1A1A] text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                {req}
              </span>
            ))}
          </div>

          {/* Large Visual Simulation */}
          <div className="w-full max-w-5xl h-[400px] md:h-[600px] mx-auto mt-12">
            <VisualSimulation type={chart.id} />
          </div>
        </motion.div>
      </section>

      {/* Content Sections */}
      <main className="max-w-7xl mx-auto px-6 py-32 space-y-40">
        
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
