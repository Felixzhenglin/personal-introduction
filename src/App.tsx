import { motion } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

export default function App() {
  const profile = {
    name: "林君傲",
    title: "会议口译 / 国际会议运营",
    phone: "+86 186-7030-5425",
    wechat: "lin892794490",
    tags: ["英语专八", "CATTI二级", "跨文化沟通", "AI工具应用"]
  };

  const links = [
    { 
      icon: Phone, 
      title: "拨打电话", 
      subtitle: profile.phone, 
      href: `tel:${profile.phone.replace(/-/g, '')}`,
      primary: true
    },
    { 
      icon: MessageCircle, 
      title: "添加微信", 
      subtitle: `ID: ${profile.wechat}`, 
      href: "#",
      primary: false
    },
    { 
      icon: FileText, 
      title: "下载完整简历", 
      subtitle: "PDF 格式 · 包含详细项目经历", 
      href: "#",
      primary: false
    },
    { 
      icon: Briefcase, 
      title: "查看过往项目", 
      subtitle: "国际会议统筹 & 商务洽谈口译", 
      href: "#",
      primary: false
    },
  ];

  // 玻璃拟物态基础类名
  const glassCardClass = "bg-white/60 backdrop-blur-2xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)] rounded-3xl";

  return (
    <div className="relative min-h-screen bg-[#f5f5f7] text-slate-900 font-sans overflow-hidden selection:bg-slate-900 selection:text-white">
      {/* 背景光晕 - 营造液态玻璃的底层色彩 */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-200/40 blur-[120px] mix-blend-multiply" />
        <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-200/40 blur-[120px] mix-blend-multiply" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-pink-200/30 blur-[120px] mix-blend-multiply" />
      </div>

      {/* 主容器 - 限制最大宽度，适合移动端和桌面端展示 */}
      <main className="relative z-10 max-w-md mx-auto px-6 py-12 flex flex-col gap-6">
        
        {/* 头部个人信息区 */}
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`${glassCardClass} p-8 flex flex-col items-center text-center`}
        >
          <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-tr from-slate-100 to-slate-300 p-1 shadow-inner">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-3xl font-bold text-slate-800 tracking-tighter">
              林
            </div>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight mb-2">{profile.name}</h1>
          <p className="text-slate-500 font-medium tracking-wide text-sm uppercase">{profile.title}</p>
        </motion.header>

        {/* 核心链接区 */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3"
        >
          {links.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              whileHover={{ scale: 0.98, backgroundColor: "rgba(255, 255, 255, 0.8)" }}
              whileTap={{ scale: 0.95 }}
              className={`${glassCardClass} p-4 flex items-center gap-4 group transition-colors duration-300 ${
                link.primary ? 'bg-white/80 border-white/80' : ''
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                link.primary ? 'bg-slate-900 text-white' : 'bg-white/50 text-slate-700 shadow-sm'
              }`}>
                <link.icon size={20} strokeWidth={2.5} />
              </div>
              <div className="flex-1 text-left">
                <h2 className="font-semibold text-slate-900">{link.title}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{link.subtitle}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center text-slate-400 group-hover:text-slate-900 group-hover:bg-white transition-all shadow-sm">
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </div>
            </motion.a>
          ))}
        </motion.section>

        {/* 包豪斯风格 Bento Grid 信息区 */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-3"
        >
          {/* 教育背景卡片 */}
          <div className={`${glassCardClass} p-5 col-span-2 flex items-start gap-4`}>
            <div className="w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center text-slate-700 shrink-0 shadow-sm">
              <GraduationCap size={20} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Education</h3>
              <div className="mb-3">
                <p className="font-semibold text-sm">厦门大学</p>
                <p className="text-xs text-slate-500">英语口译 硕士 · GPA 3.87</p>
              </div>
              <div>
                <p className="font-semibold text-sm">中南林业科技大学</p>
                <p className="text-xs text-slate-500">翻译 本科</p>
              </div>
            </div>
          </div>

          {/* 技能标签卡片 */}
          <div className={`${glassCardClass} p-5 col-span-2`}>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-slate-400" />
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Core Strengths</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.tags.map((tag, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1.5 bg-white/50 border border-white/60 rounded-lg text-xs font-medium text-slate-700 shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 底部版权/Logo */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center py-6"
        >
          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">
            Designed with Bauhaus & Mac OS Aesthetics
          </p>
        </motion.footer>

      </main>
    </div>
  );
}
