import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  User, 
  ShieldCheck, 
  Store, 
  Users, 
  Sparkles, 
  ArrowRight, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle2, 
  Zap, 
  MessageSquare, 
  BarChart3, 
  Settings,
  BrainCircuit,
  Mic,
  Send,
  RefreshCw,
  Trophy,
  Target,
  TrendingUp,
  Clock,
  Smile,
  Frown,
  Meh
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from './utils';

// --- Types ---
type Scene = 'intro' | 'scene1' | 'scene3' | 'scene4' | 'scene5' | 'outro';

// --- Components ---

const Intro = ({ onStart }: { onStart: () => void, key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    className="flex flex-col items-center justify-center h-full text-center p-8 space-y-8"
  >
    <div className="relative">
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute -inset-8 bg-blue-500/20 blur-3xl rounded-full"
      />
      <h1 className="text-6xl font-black tracking-tighter bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent leading-none">
        AI 时代汽车商业<br />沙盘体验营
      </h1>
    </div>
    <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
      跳出纯技术视角，触碰技术背后的商业本质。<br />
      沉浸式代入“门店投资人”视角，完成五大商业闯关。
    </p>
    <button 
      onClick={onStart}
      className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
    >
      <span className="relative z-10 flex items-center gap-2">
        开启模拟经营 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </span>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
  </motion.div>
);

// --- Scene 1: VOC Lead Cleaning ---
const Scene1 = ({ onNext }: { onNext: () => void, key?: string }) => {
  const [step, setStep] = useState<'washer' | 'persona'>('washer');
  const [isCleaning, setIsCleaning] = useState(false);
  const [cleanedData, setCleanedData] = useState<any[]>([]);
  
  const rawData = [
    { id: 1, text: "最近想换个大点的车，二胎家庭真的挤爆了...", type: 'high' },
    { id: 2, text: "这车内饰一般般，还是看看别的吧。", type: 'normal' },
    { id: 3, text: "今天天气真不错，适合出去玩。", type: 'invalid' },
    { id: 4, text: "智能驾驶真的靠谱吗？想体验一下。", type: 'high' },
    { id: 5, text: "求推荐20万左右的SUV，空间要大。", type: 'normal' },
    { id: 6, text: "刚提了新车，心情美滋滋。", type: 'invalid' },
    { id: 7, text: "听说这车的女王副驾很舒服，老婆点名要看。", type: 'high' },
    { id: 8, text: "二手车市场水太深了。", type: 'invalid' },
  ];

  const handleClean = () => {
    setIsCleaning(true);
    setTimeout(() => {
      setCleanedData(rawData);
      setIsCleaning(false);
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col p-6 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">场景 1：找客户</h2>
          <p className="text-gray-400">VOC 线索清洗与画像</p>
        </div>
        <div className="flex gap-2">
          <div className={cn("w-3 h-3 rounded-full", step === 'washer' ? "bg-blue-500" : "bg-gray-700")} />
          <div className={cn("w-3 h-3 rounded-full", step === 'persona' ? "bg-blue-500" : "bg-gray-700")} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'washer' ? (
          <motion.div 
            key="washer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 grid grid-cols-12 gap-6 overflow-hidden"
          >
            {/* Left: Waterfall */}
            <div className="col-span-8 bg-zinc-900/50 rounded-2xl border border-zinc-800 flex flex-col overflow-hidden">
              <div className="p-4 border-bottom border-zinc-800 bg-zinc-900/80 flex justify-between items-center">
                <span className="text-sm font-mono text-zinc-500 uppercase tracking-widest">全网线索情报单</span>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs text-zinc-400">实时抓取中...</span>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-sm">
                {rawData.map((item, i) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={cn(
                      "p-3 rounded-lg border transition-all duration-500",
                      cleanedData.length > 0 
                        ? item.type === 'high' ? "bg-blue-500/20 border-blue-500/50 text-blue-100 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                          : item.type === 'normal' ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-100"
                          : "bg-zinc-800/50 border-zinc-700 text-zinc-500 opacity-50"
                        : "bg-zinc-800/30 border-zinc-700 text-zinc-400"
                    )}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="text-[10px] opacity-50">#SOURCE_SOCIAL_MEDIA</span>
                      {cleanedData.length > 0 && (
                        <span className="text-[10px] font-bold uppercase">
                          {item.type === 'high' ? "高潜金矿" : item.type === 'normal' ? "常态线索" : "无效信息"}
                        </span>
                      )}
                    </div>
                    {item.text}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Controls */}
            <div className="col-span-4 flex flex-col justify-center items-center space-y-8 p-6 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold">舆情数据清洗大屏</h3>
                <p className="text-sm text-zinc-500">The Data Washer</p>
              </div>

              <div className="relative">
                {isCleaning && (
                  <motion.div 
                    initial={{ top: '0%' }}
                    animate={{ top: '100%' }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,1)] z-10"
                  />
                )}
                <button 
                  onClick={handleClean}
                  disabled={isCleaning || cleanedData.length > 0}
                  className={cn(
                    "w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center gap-2 transition-all",
                    isCleaning ? "border-blue-500 bg-blue-500/10" : "border-zinc-700 hover:border-blue-500 hover:bg-blue-500/5"
                  )}
                >
                  <RefreshCw className={cn("w-8 h-8", isCleaning && "animate-spin")} />
                  <span className="text-xs font-bold">{isCleaning ? "清洗中" : "AI 清洗"}</span>
                </button>
              </div>

              {cleanedData.length > 0 && (
                <motion.button 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setStep('persona')}
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-bold"
                >
                  查看客户画像 <ChevronRight className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="persona"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex items-center justify-center p-12"
          >
            <div className="relative w-full max-w-2xl bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500" />
              
              <div className="p-8 grid grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-blue-500 uppercase tracking-widest">Persona Card</span>
                    <h3 className="text-4xl font-black italic">疲惫的二胎奶爸</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-zinc-800/50 rounded-xl border border-zinc-700">
                      <div className="text-[10px] text-zinc-500 uppercase mb-1">AI 置信度</div>
                      <div className="text-2xl font-mono font-bold text-blue-400">95%</div>
                    </div>
                    <div className="p-3 bg-zinc-800/50 rounded-xl border border-zinc-700">
                      <div className="text-[10px] text-zinc-500 uppercase mb-1">情绪状态</div>
                      <div className="text-2xl font-bold flex items-center gap-2">
                        <Meh className="w-6 h-6 text-yellow-500" /> 焦虑
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] text-zinc-500 uppercase">核心痛点</div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-full">空间极度局促</span>
                      <span className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-full">长途驾驶疲劳</span>
                      <span className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-full">安全焦虑</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div className="p-6 bg-blue-500/5 rounded-2xl border border-blue-500/20 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">推荐车型匹配度</span>
                      <span className="text-xl font-mono font-bold text-blue-400">98%</span>
                    </div>
                    <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '98%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-blue-500"
                      />
                    </div>
                    <div className="text-xs text-zinc-400 leading-relaxed">
                      建议主打“智能驾驶辅助”缓解疲劳，以及“大六座空间”解决二胎刚需。
                    </div>
                  </div>

                  <button 
                    onClick={onNext}
                    className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
                  >
                    进入下一关 <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Scene 3: AI Quality Inspection ---
const Scene3 = ({ onNext }: { onNext: () => void, key?: string }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState<any | null>(null);

  const radarData = [
    { subject: '破冰能力', A: 45, fullMark: 100 },
    { subject: '痛点挖掘', A: 30, fullMark: 100 },
    { subject: '竞品应对', A: 60, fullMark: 100 },
    { subject: '逼单时机', A: 20, fullMark: 100 },
    { subject: '情绪稳定性', A: 85, fullMark: 100 },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setReport({
        score: 55,
        risk: '流失风险极高',
        deductions: [
          '未触发【女王副驾】卖点',
          '逼单动作缺失',
          '对二胎空间痛点回应模糊'
        ],
        suggestion: '“哥，车是您开，但舒不舒服得嫂子说了算。这女王副驾带按摩和腿托，嫂子坐着舒服，您开车也省心。”'
      });
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col p-6 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">场景 3：聊客户</h2>
          <p className="text-gray-400">AI 语音质检与评分</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Left: Radar Chart */}
        <div className="col-span-7 bg-zinc-900/50 rounded-2xl border border-zinc-800 flex flex-col p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-500" /> 销售能力多维分析
            </h3>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">The Inquisitor</span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#27272a" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Sales Skill"
                  dataKey="A"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Report */}
        <div className="col-span-5 flex flex-col space-y-4">
          {!report ? (
            <div className="flex-1 flex flex-col items-center justify-center bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800 p-8 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center">
                <Mic className={cn("w-10 h-10 text-zinc-500", isGenerating && "animate-pulse text-blue-500")} />
              </div>
              <div className="space-y-2">
                <h4 className="font-bold">等待实战录音...</h4>
                <p className="text-sm text-zinc-500">完成1分钟推销后生成报告</p>
              </div>
              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold rounded-xl transition-all"
              >
                {isGenerating ? "分析中..." : "生成报告"}
              </button>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col space-y-4"
            >
              <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-red-500 uppercase font-bold">综合得分</div>
                  <div className="text-6xl font-black text-red-500">55</div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-red-500 font-bold mb-1">
                    <AlertCircle className="w-4 h-4" /> {report.risk}
                  </div>
                  <div className="text-xs text-zinc-400">建议立即介入话术辅导</div>
                </div>
              </div>

              <div className="flex-1 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-4 overflow-y-auto">
                <div className="space-y-2">
                  <div className="text-[10px] text-zinc-500 uppercase font-bold">AI 扣分项</div>
                  <ul className="space-y-2">
                    {report.deductions.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-zinc-800 space-y-2">
                  <div className="text-[10px] text-blue-500 uppercase font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> AI 赋能建议
                  </div>
                  <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-xl text-sm italic text-blue-100 leading-relaxed">
                    {report.suggestion}
                  </div>
                </div>
              </div>

              <button 
                onClick={onNext}
                className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
              >
                进入下一关 <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Scene 4: Store Management ---
const Scene4 = ({ onNext }: { onNext: () => void, key?: string }) => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [strategy, setStrategy] = useState<string | null>(null);
  const [isDeployed, setIsDeployed] = useState(false);

  const vips = [
    { id: 1, name: "张先生", tag: "越野老炮", status: 'warning' },
    { id: 2, name: "李女士", tag: "二胎妈妈", status: 'normal' },
    { id: 3, name: "王总", tag: "商务精英", status: 'warning' },
  ];

  const handleDeploy = () => {
    setIsDeployed(true);
    setTimeout(() => {
      setIsDeployed(false);
      onNext();
    }, 3000);
  };

  return (
    <div className="h-full flex flex-col p-6 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">场景 4：管门店</h2>
          <p className="text-gray-400">客户忠诚度与智能营销</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Left: CDP Dashboard */}
        <div className="col-span-8 flex flex-col space-y-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-500 animate-pulse" />
            </div>
            <div>
              <div className="text-lg font-bold text-red-500">流失预警：本月预计流失 12 位高价值客户</div>
              <div className="text-xs text-red-500/70">AI 建议：立即启动“精准唤醒”计划</div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-3 gap-4">
            {vips.map(vip => (
              <div 
                key={vip.id}
                onClick={() => setSelectedTag(vip.tag)}
                className={cn(
                  "p-6 rounded-2xl border transition-all cursor-pointer group",
                  selectedTag === vip.tag ? "bg-blue-500/10 border-blue-500" : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
                )}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <User className="w-6 h-6 text-zinc-400" />
                  </div>
                  {vip.status === 'warning' && <span className="px-2 py-0.5 bg-red-500 text-[10px] font-bold rounded uppercase">流失高危</span>}
                </div>
                <h4 className="text-xl font-bold mb-1">{vip.name}</h4>
                <div className="text-xs text-zinc-500 mb-4">标签：{vip.tag}</div>
                <div className="pt-4 border-t border-zinc-800 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] text-blue-500 font-bold uppercase">配置策略</span>
                  <ChevronRight className="w-4 h-4 text-blue-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Strategy Config */}
        <div className="col-span-4 bg-zinc-900/50 rounded-2xl border border-zinc-800 flex flex-col p-6">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Settings className="w-5 h-5 text-blue-500" /> 智能营销调度台
            </h3>
          </div>

          <div className="flex-1 space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] text-zinc-500 uppercase font-bold">1. 选择目标群体</label>
              <div className="grid grid-cols-1 gap-2">
                {['越野老炮', '二胎妈妈', '商务精英'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={cn(
                      "w-full p-3 rounded-xl border text-sm font-medium transition-all text-left",
                      selectedTag === tag ? "bg-blue-500 border-blue-400 text-white" : "bg-zinc-800 border-zinc-700 text-zinc-400"
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] text-zinc-500 uppercase font-bold">2. 配置激励手段</label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'a', label: '0元检测 + 8折保养券', desc: '高价值服务唤醒' },
                  { id: 'b', label: '免费全车除甲醛', desc: '针对家庭用户痛点' },
                  { id: 'c', label: '9.9元洗车', desc: '低价引流（不推荐）' }
                ].map(item => (
                  <button 
                    key={item.id}
                    onClick={() => setStrategy(item.id)}
                    className={cn(
                      "w-full p-3 rounded-xl border text-left transition-all",
                      strategy === item.id ? "bg-blue-500 border-blue-400 text-white" : "bg-zinc-800 border-zinc-700 text-zinc-400"
                    )}
                  >
                    <div className="text-sm font-bold">{item.label}</div>
                    <div className={cn("text-[10px]", strategy === item.id ? "text-blue-100" : "text-zinc-500")}>{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={handleDeploy}
            disabled={!selectedTag || !strategy || isDeployed}
            className={cn(
              "w-full py-4 font-bold rounded-xl transition-all flex items-center justify-center gap-2",
              isDeployed ? "bg-green-500 text-white" : "bg-white text-black hover:bg-zinc-200"
            )}
          >
            {isDeployed ? (
              <><CheckCircle2 className="w-5 h-5" /> 策略已下发</>
            ) : (
              <><Zap className="w-5 h-5" /> 一键下发策略</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Scene 5: Digital Sales Champion ---
const Scene5 = ({ onNext }: { onNext: () => void, key?: string }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [chat, setChat] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [input, setInput] = useState('');

  const handleInject = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setIsLive(true);
      setChat([{ role: 'ai', text: '您好，我是您的专属数字主理人。关于这款车，您有什么想了解的？' }]);
    }, 2000);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const newChat = [...chat, { role: 'user' as const, text: input }];
    setChat(newChat);
    setInput('');
    
    setTimeout(() => {
      let response = "抱歉，关于价格我需要请示老板。";
      if (input.includes('降价') || input.includes('便宜')) {
        response = "老板给我的底线是降价不能超过5000元，但我可以为您争取两次免费保养，您看怎么样？";
      }
      setChat([...newChat, { role: 'ai', text: response }]);
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col p-6 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">场景 5：留客户</h2>
          <p className="text-gray-400">终极对决 - 手搓数字销冠</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Left: Prompt Blueprint */}
        <div className="col-span-5 bg-zinc-900/50 rounded-2xl border border-zinc-800 flex flex-col p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-blue-500" /> Prompt 配置蓝图
            </h3>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">The Avatar Forge</span>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {[
              { label: '人设设定', value: '专业、亲和、懂家庭的汽车专家' },
              { label: '核心卖点', value: '女王副驾、L3级智驾、超大空间' },
              { label: '竞品拦截', value: '强调安全性与续航真实性' },
              { label: '老板底线', value: '降价不超过5000，可送保养' },
            ].map((item, i) => (
              <div key={i} className="space-y-1.5">
                <label className="text-[10px] text-zinc-500 uppercase font-bold">{item.label}</label>
                <div className="p-3 bg-zinc-800 border border-zinc-700 rounded-xl text-sm text-zinc-300">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={handleInject}
            disabled={isGenerating || isLive}
            className={cn(
              "mt-6 w-full py-4 font-bold rounded-xl transition-all flex items-center justify-center gap-2",
              isLive ? "bg-blue-500/20 text-blue-400 border border-blue-500/50" : "bg-blue-600 text-white hover:bg-blue-500"
            )}
          >
            {isGenerating ? "注入灵魂中..." : isLive ? "灵魂已注入" : "注入灵魂"}
          </button>
        </div>

        {/* Right: Digital Avatar */}
        <div className="col-span-7 bg-zinc-900/50 rounded-2xl border border-zinc-800 flex flex-col overflow-hidden relative">
          {!isLive ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-6">
              <div className="w-48 h-48 rounded-full bg-zinc-800 border-4 border-zinc-700 flex items-center justify-center overflow-hidden grayscale opacity-50">
                <User className="w-24 h-24 text-zinc-600" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-zinc-500">等待注入灵魂...</h4>
                <p className="text-sm text-zinc-600">配置完成后启动数字销冠</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col">
              {/* Avatar Header */}
              <div className="p-6 border-b border-zinc-800 flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 p-1">
                    <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center overflow-hidden">
                      <img src="https://picsum.photos/seed/avatar/200" alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-zinc-900 rounded-full" />
                </div>
                <div>
                  <h4 className="font-bold">数字主理人 v1.0</h4>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[1, 2, 3].map(i => (
                        <motion.div 
                          key={i}
                          animate={{ height: [4, 12, 4] }}
                          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                          className="w-0.5 bg-blue-500"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-zinc-500 uppercase font-mono">Listening...</span>
                  </div>
                </div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {chat.map((msg, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={cn(
                      "max-w-[80%] p-4 rounded-2xl text-sm",
                      msg.role === 'user' 
                        ? "ml-auto bg-blue-600 text-white rounded-tr-none" 
                        : "mr-auto bg-zinc-800 text-zinc-100 rounded-tl-none border border-zinc-700"
                    )}
                  >
                    {msg.text}
                  </motion.div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-4 bg-zinc-900/80 border-t border-zinc-800">
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="扮演刁钻客户发难（如：降价2万！）"
                    className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                  <button 
                    onClick={handleSend}
                    className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {isLive && (
        <div className="flex justify-center">
          <button 
            onClick={onNext}
            className="px-12 py-4 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-2xl shadow-white/10"
          >
            完成所有挑战 <Trophy className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

const Outro = ({ onRestart }: { onRestart: () => void, key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex flex-col items-center justify-center h-full text-center p-8 space-y-12"
  >
    <div className="relative">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-12 border border-blue-500/20 rounded-full border-dashed"
      />
      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.5)]">
        <Trophy className="w-16 h-16 text-white" />
      </div>
    </div>

    <div className="space-y-4">
      <h2 className="text-5xl font-black tracking-tighter">恭喜完成闯关！</h2>
      <p className="text-xl text-gray-400 max-w-xl mx-auto leading-relaxed">
        你已经掌握了AI时代汽车商业的核心逻辑：<br />
        <span className="text-white font-bold">伟大的技术只有在解决真实的商业痛点时，才能爆发巨大的能量。</span>
      </p>
    </div>

    <div className="grid grid-cols-3 gap-8 w-full max-w-3xl">
      {[
        { icon: <Target className="w-6 h-6" />, label: '精准获客', value: '100%' },
        { icon: <TrendingUp className="w-6 h-6" />, label: '转化效率', value: '+45%' },
        { icon: <Smile className="w-6 h-6" />, label: '客户满意度', value: '98%' },
      ].map((stat, i) => (
        <div key={i} className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 space-y-2">
          <div className="flex justify-center text-blue-500">{stat.icon}</div>
          <div className="text-2xl font-black">{stat.value}</div>
          <div className="text-[10px] text-zinc-500 uppercase font-bold">{stat.label}</div>
        </div>
      ))}
    </div>

    <button 
      onClick={onRestart}
      className="px-8 py-4 border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-white rounded-full transition-all flex items-center gap-2"
    >
      <RefreshCw className="w-4 h-4" /> 重新开始模拟
    </button>
  </motion.div>
);

// --- Main App ---

const App = () => {
  const [currentScene, setCurrentScene] = useState<Scene>('intro');

  return (
    <div className="h-screen w-screen bg-[#09090b] text-white font-sans overflow-hidden selection:bg-blue-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 border-b border-zinc-800/50 bg-zinc-950/50 backdrop-blur-md z-50 flex items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-black" />
          </div>
          <span className="font-black tracking-tighter text-xl uppercase">AIShow</span>
        </div>
        
        {currentScene !== 'intro' && currentScene !== 'outro' && (
          <div className="flex items-center gap-8">
            {[
              { id: 'scene1', label: '找客户', icon: <Search className="w-4 h-4" /> },
              { id: 'scene3', label: '聊客户', icon: <MessageSquare className="w-4 h-4" /> },
              { id: 'scene4', label: '管门店', icon: <Store className="w-4 h-4" /> },
              { id: 'scene5', label: '留客户', icon: <Users className="w-4 h-4" /> },
            ].map((step, i) => (
              <div 
                key={step.id}
                className={cn(
                  "flex items-center gap-2 transition-all",
                  currentScene === step.id ? "text-white" : "text-zinc-600"
                )}
              >
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border",
                  currentScene === step.id ? "bg-blue-500 border-blue-400" : "bg-zinc-900 border-zinc-800"
                )}>
                  {i + 1}
                </div>
                <span className="text-xs font-bold hidden md:block">{step.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] font-mono text-zinc-500">
            SESSION_ID: {Math.random().toString(36).substring(7).toUpperCase()}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 h-full relative z-10">
        <AnimatePresence mode="wait">
          {currentScene === 'intro' && <Intro key="intro" onStart={() => setCurrentScene('scene1')} />}
          {currentScene === 'scene1' && <Scene1 key="scene1" onNext={() => setCurrentScene('scene3')} />}
          {currentScene === 'scene3' && <Scene3 key="scene3" onNext={() => setCurrentScene('scene4')} />}
          {currentScene === 'scene4' && <Scene4 key="scene4" onNext={() => setCurrentScene('scene5')} />}
          {currentScene === 'scene5' && <Scene5 key="scene5" onNext={() => setCurrentScene('outro')} />}
          {currentScene === 'outro' && <Outro key="outro" onRestart={() => setCurrentScene('intro')} />}
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="fixed bottom-4 left-8 text-[10px] text-zinc-600 font-mono uppercase tracking-widest pointer-events-none">
        Automotive Business Sandbox v1.0 // Powered by Gemini 3 Flash
      </footer>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
