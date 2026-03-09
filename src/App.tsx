/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Play, 
  ArrowRight, 
  Check, 
  MessageSquare, 
  Instagram, 
  Twitter, 
  Mail, 
  ChevronDown,
  ExternalLink,
  Send,
  X,
  Menu
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { cn } from "./lib/utils";

// --- Types ---

interface Project {
  id: number;
  title: string;
  category: string;
  videoUrl: string;
  thumbnail: string;
}

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

// --- Mock Data ---

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Urban Rhythms",
    category: "Commercial",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "https://picsum.photos/seed/urban/1280/720"
  },
  {
    id: 2,
    title: "The Silent Peak",
    category: "Documentary",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    thumbnail: "https://picsum.photos/seed/mountain/1280/720"
  },
  {
    id: 3,
    title: "Neon Dreams",
    category: "Music Video",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "https://picsum.photos/seed/neon/1280/720"
  },
  {
    id: 4,
    title: "Minimalist Living",
    category: "Lifestyle",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    thumbnail: "https://picsum.photos/seed/minimal/1280/720"
  }
];

const PRICING: PricingTier[] = [
  {
    name: "基础剪辑",
    price: "¥1,500+",
    description: "适用于短视频、Vlog或简单的社交媒体内容。",
    features: ["最高 3 分钟成片", "基础调色 & 音频优化", "1 次免费修改", "48小时内交付"]
  },
  {
    name: "专业制作",
    price: "¥4,500+",
    description: "适用于商业广告、企业宣传片或深度纪录片。",
    features: ["最高 10 分钟成片", "高级调色 & 视觉特效", "3 次免费修改", "包含背景音乐授权", "优先交付"],
    recommended: true
  },
  {
    name: "定制项目",
    price: "联系报价",
    description: "针对长期合作或大规模视频项目的定制化方案。",
    features: ["全流程创意参与", "专属剪辑风格定制", "无限次修改", "多平台版本适配", "素材管理服务"]
  }
];

const PROCESS = [
  { step: "01", title: "需求沟通", desc: "深入了解您的品牌故事、目标受众及视频核心诉求。" },
  { step: "02", title: "素材审阅", desc: "整理原始素材，确定剪辑节奏与整体视觉风格。" },
  { step: "03", title: "初剪交付", desc: "提交第一版剪辑，进行核心逻辑与节奏的确认。" },
  { step: "04", title: "精修调色", desc: "根据反馈进行细节打磨，完成调色与音频混响。" },
  { step: "05", title: "最终交付", desc: "输出最高质量成片，确保多平台完美呈现。" }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-xl border-b border-black/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tighter">STUDIO.</a>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-black/60">
          <a href="#work" className="hover:text-black transition-colors">作品集</a>
          <a href="#pricing" className="hover:text-black transition-colors">业务报价</a>
          <a href="#process" className="hover:text-black transition-colors">合作模式</a>
          <a href="#contact" className="px-4 py-2 bg-black text-white rounded-full hover:bg-black/80 transition-all">开始合作</a>
        </div>

        <button className="md:hidden p-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
};

const VideoModal = ({ project, onClose }: { project: Project, onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4 md:p-12"
  >
    <button onClick={onClose} className="absolute top-8 right-8 text-white/60 hover:text-white transition-colors z-[110]">
      <X className="w-8 h-8" />
    </button>
    <div className="w-full max-w-6xl aspect-video bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl">
      <video 
        src={project.videoUrl} 
        controls 
        autoPlay 
        className="w-full h-full object-contain"
      />
    </div>
  </motion.div>
);

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "你好！我是你的专属剪辑顾问。有什么我可以帮你的吗？" }
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    const newHistory = [...chatHistory, { role: 'user' as const, text: message }];
    setChatHistory(newHistory);
    setMessage("");
    
    // Simple automated response
    setTimeout(() => {
      setChatHistory(prev => [...prev, { 
        role: 'bot', 
        text: "收到您的消息！我会尽快通过邮件或微信与您取得联系。您可以先留下您的联系方式。" 
      }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-[350px] bg-white rounded-3xl shadow-2xl border border-black/5 overflow-hidden flex flex-col"
          >
            <div className="bg-black p-6 text-white">
              <h3 className="font-bold text-lg">在线咨询</h3>
              <p className="text-xs text-white/60">通常在 1 小时内回复</p>
            </div>
            
            <div className="flex-1 h-[350px] overflow-y-auto p-6 space-y-4 bg-neutral-50">
              {chatHistory.map((chat, i) => (
                <div key={i} className={cn(
                  "max-w-[80%] p-3 rounded-2xl text-sm",
                  chat.role === 'user' 
                    ? "bg-black text-white ml-auto rounded-tr-none" 
                    : "bg-white text-black shadow-sm rounded-tl-none border border-black/5"
                )}>
                  {chat.text}
                </div>
              ))}
            </div>

            <div className="p-4 bg-white border-t border-black/5 flex gap-2">
              <input 
                type="text" 
                placeholder="输入消息..." 
                className="flex-1 bg-neutral-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-black/10"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                className="p-2 bg-black text-white rounded-full hover:bg-black/80 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500",
          isOpen ? "bg-white text-black rotate-90" : "bg-black text-white"
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <Navbar />
      <ChatWidget />

      <AnimatePresence>
        {selectedProject && (
          <VideoModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <motion.div style={{ opacity, scale }} className="z-10">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xs font-bold tracking-[0.3em] uppercase text-black/40 mb-6 block"
          >
            Independent Video Editor
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8"
          >
            用镜头叙述<br />
            <span className="text-neutral-300">不凡的故事</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-black/60 max-w-2xl mx-auto mb-12 font-medium"
          >
            极简主义剪辑美学，专注于商业广告、纪录片与高端品牌内容的视觉呈现。
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#work" className="px-8 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2">
              查看作品 <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="px-8 py-4 bg-white border border-black/10 rounded-full font-bold hover:bg-neutral-50 transition-colors">
              开始咨询
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-black/20"
        >
          <span className="text-[10px] font-bold tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-black/20 to-transparent" />
        </motion.div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-32 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">精选作品</h2>
              <p className="text-black/60 text-lg">每一帧都经过深思熟虑，只为传递最纯粹的情感与信息。</p>
            </div>
            <div className="flex gap-4">
              {["All", "Commercial", "Documentary", "Music Video"].map((cat) => (
                <button key={cat} className="text-sm font-bold text-black/40 hover:text-black transition-colors">
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {PROJECTS.map((project, i) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[16/10] bg-neutral-200 rounded-3xl overflow-hidden mb-6">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl scale-90 group-hover:scale-100 transition-transform duration-500">
                      <Play className="w-6 h-6 fill-black" />
                    </div>
                  </div>
                  <div className="absolute top-6 left-6 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                    {project.category}
                  </div>
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-2 group-hover:translate-x-2 transition-transform duration-500">{project.title}</h3>
                <p className="text-black/40 text-sm font-medium">View Project Details</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">业务报价</h2>
            <p className="text-black/60 text-lg">透明的定价体系，确保每一分投入都能转化为高质量的视觉产出。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING.map((tier, i) => (
              <motion.div 
                key={tier.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-8 rounded-[2.5rem] flex flex-col transition-all duration-500",
                  tier.recommended 
                    ? "bg-black text-white shadow-2xl scale-105 z-10" 
                    : "bg-neutral-50 border border-black/5 hover:border-black/20"
                )}
              >
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black">{tier.price}</span>
                  </div>
                  <p className={cn("text-sm mt-4", tier.recommended ? "text-white/60" : "text-black/40")}>
                    {tier.description}
                  </p>
                </div>

                <div className="flex-1 space-y-4 mb-12">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className={cn(
                        "w-5 h-5 rounded-full flex items-center justify-center",
                        tier.recommended ? "bg-white/10" : "bg-black/5"
                      )}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={cn(
                  "w-full py-4 rounded-full font-bold transition-all",
                  tier.recommended 
                    ? "bg-white text-black hover:bg-neutral-200" 
                    : "bg-black text-white hover:bg-black/80"
                )}>
                  立即预约
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-32 px-6 bg-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8">合作模式</h2>
              <p className="text-white/60 text-lg mb-12">
                标准化的工作流，确保从创意萌芽到成片交付的每一个环节都高效、透明且充满创意。
              </p>
              <div className="space-y-12">
                {PROCESS.map((item, i) => (
                  <motion.div 
                    key={item.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-8 group"
                  >
                    <span className="text-2xl font-black text-white/20 group-hover:text-white transition-colors duration-500">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-neutral-900 rounded-[3rem] overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/editor/1000/1000" 
                  alt="Editing Process"
                  className="w-full h-full object-cover opacity-50 grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 p-12 bg-white text-black rounded-[2rem] shadow-2xl hidden md:block">
                <div className="text-4xl font-black mb-2">100+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-black/40">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer id="contact" className="py-32 px-6 border-t border-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-12">准备好开始了吗？</h2>
            <a 
              href="mailto:hello@studio.com" 
              className="text-2xl md:text-4xl font-bold hover:text-neutral-400 transition-colors underline underline-offset-8"
            >
              hello@studio.com
            </a>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-12 pt-12 border-t border-black/5">
            <div className="text-sm font-bold tracking-tighter">STUDIO. © 2024</div>
            
            <div className="flex gap-8">
              <a href="#" className="text-black/40 hover:text-black transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-black/40 hover:text-black transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-black/40 hover:text-black transition-colors"><Mail className="w-5 h-5" /></a>
            </div>

            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-black/40">
              <a href="#" className="hover:text-black transition-colors">Privacy</a>
              <a href="#" className="hover:text-black transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
