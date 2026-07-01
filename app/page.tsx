'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Search,
  Clock,
  Link2,
  Palette,
  MousePointerClick,
  Github,
  Mail,
  Star,
  ChevronDown,
  Globe,
  Layers,
  Settings,
  Chrome,
  Download,
} from 'lucide-react';

const SCREENSHOT_URL =
  'https://luckycola.com.cn/public/imgs/luckycola_Imghub_forever_ApNjRAZC17828830284028184.png';
const LOGO_URL =
  'https://luckycola.com.cn/public/imgs/luckycola_Imghub_forever_LeQR5Dt917828830693737077.png';

const features = [
  {
    icon: Clock,
    title: '实时时钟与日期',
    desc: '简洁大字时钟实时显示，当前日期自动更新，让你一眼即知时间，专注当下。',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
  },
  {
    icon: Search,
    title: '极简搜索框',
    desc: '页面核心元素——一个简洁、响应迅速的搜索框，无多余装饰，直达搜索目标。',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: Link2,
    title: '快速链接',
    desc: '支持自定义快速访问书签，常用网站一键直达，完全按照你的使用习惯排列。',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: Palette,
    title: '壁纸自定义',
    desc: '通过右键菜单轻松更换壁纸，打造专属于你的个性化新标签页视觉风格。',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
  },
  {
    icon: MousePointerClick,
    title: '右键设置面板',
    desc: '所有设置均通过右键菜单访问，保持界面零干扰，需要时即刻打开，随时调整。',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  {
    icon: Layers,
    title: '轻量无依赖',
    desc: '设计极度克制，无冗余功能，页面加载极快，不占用系统资源，开箱即用。',
    color: 'text-slate-500',
    bg: 'bg-slate-50',
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const featRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-100 flex-shrink-0">
              <img
                src="https://luckycola.com.cn/public/imgs/luckycola_Imghub_forever_LeQR5Dt917828830693737077.png"
                alt="Xqvyrz Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className={`font-semibold tracking-wider text-sm uppercase transition-colors ${
                scrolled ? 'text-slate-900' : 'text-white'
              }`}
            >
              Xqvyrz
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {['功能', '关于', '体验'].map((item) => (
              <button
                key={item}
                onClick={() =>
                  document.getElementById(item)?.scrollIntoView({ behavior: 'smooth' })
                }
                className={`text-sm font-medium transition-colors hover:opacity-70 ${
                  scrolled ? 'text-slate-600' : 'text-white/80'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
          <a
            href="https://github.com/RuanMingze/xqvyrz"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-full transition-all ${
              scrolled
                ? 'bg-slate-900 text-white hover:bg-slate-700'
                : 'bg-white/15 text-white border border-white/30 hover:bg-white/25'
            }`}
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #533483 100%)',
        }}
      >
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-16 flex flex-col items-center gap-8 text-center">
          {/* Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/70 text-xs font-medium">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            极简主义 &middot; 浏览器新标签页
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extralight text-white leading-[1.1] tracking-tight">
            让每次新标签页<br />
            <span className="font-semibold bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
              都更简洁纯粹
            </span>
          </h1>

          <p className="max-w-xl text-white/60 text-lg font-light leading-relaxed">
            Xqvyrz 是一款极简风格的浏览器主页，搜索框、时钟、快速链接——只留下你真正需要的，其余全部删去。
          </p>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <a
              href="https://github.com/RuanMingze/xqvyrz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-900 font-medium text-sm hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Github className="w-4 h-4" />
              在 GitHub 查看
            </a>
            <button
              onClick={() =>
                featRef.current?.scrollIntoView({ behavior: 'smooth' })
              }
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white font-medium text-sm hover:bg-white/20 transition-all"
            >
              了解更多
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Preview - 直接展示真实截图 */}
          <div className="w-full max-w-4xl mt-4">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/20">
              <img
                src={SCREENSHOT_URL}
                alt="Xqvyrz 搜索引擎主页截图"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 flex flex-col items-center gap-2 text-white/30 animate-bounce">
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* Features Section */}
      <section id="功能" ref={featRef} className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sky-500 text-sm font-semibold tracking-widest uppercase mb-3">
              功能特性
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 leading-tight">
              只有你真正需要的
            </h2>
            <p className="mt-4 text-slate-500 text-lg max-w-xl mx-auto">
              Xqvyrz 刻意做减法——删去一切多余功能，只留下让每次开启浏览器都感到舒适的核心元素。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="group p-6 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center mb-4`}
                >
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshot Showcase */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sky-500 text-sm font-semibold tracking-widest uppercase mb-3">
              界面预览
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-slate-900">
              一屏即世界
            </h2>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-slate-200">
            <img
              src="https://luckycola.com.cn/public/imgs/luckycola_Imghub_forever_ApNjRAZC17828830284028184.png"
              alt="Xqvyrz 主页实际截图"
              className="w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div className="text-white">
                <p className="text-xs opacity-60 mb-1">真实截图</p>
                <p className="font-medium text-sm">Xqvyrz · 搜索引擎主页</p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-white text-xs font-medium border border-white/20">
                <Globe className="w-3 h-3" />
                支持全平台浏览器
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { label: '界面元素', value: '极简', sub: '仅搜索框 + 时钟 + 快速链接' },
              { label: '加载速度', value: '极快', sub: '无冗余依赖，轻量开箱即用' },
              { label: '自定义项', value: '3+', sub: '壁纸 · 快速链接 · 搜索引擎' },
            ].map((s) => (
              <div key={s.label} className="text-center p-6 rounded-2xl bg-white border border-slate-100">
                <p className="text-3xl font-light text-slate-900 mb-1">{s.value}</p>
                <p className="text-sm font-medium text-slate-700 mb-1">{s.label}</p>
                <p className="text-xs text-slate-400">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sky-500 text-sm font-semibold tracking-widest uppercase mb-3">
              使用方式
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-slate-900">
              三步开始使用
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                step: '01',
                icon: Download,
                title: '下载扩展程序',
                desc: '点击下方下载按钮，获取 Xqvyrz 浏览器扩展 CRX 文件。',
                color: 'bg-slate-900 text-white',
              },
              {
                step: '02',
                icon: Chrome,
                title: '安装到浏览器',
                desc: '打开浏览器扩展管理页面，开启开发者模式，将 CRX 文件拖入安装；若 CRX 安装失败，可下载 ZIP 解压后选择加载已解压的扩展程序。',
                color: 'bg-sky-500 text-white',
              },
              {
                step: '03',
                icon: Settings,
                title: '主页自动替换',
                desc: '安装完成后，浏览器主页和新标签页将自动替换为 Xqvyrz 极简主页。',
                color: 'bg-emerald-500 text-white',
              },
            ].map((item, i) => (
              <div
                key={item.step}
                className="flex items-start gap-6 p-6 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}
                >
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-semibold text-slate-400 tracking-wider">
                      STEP {item.step}
                    </span>
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/search.crx"
                download
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-700 transition-all shadow-lg hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5" />
                下载 CRX 扩展
              </a>
              <a
                href="/search.zip"
                download
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-all hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5" />
                下载 ZIP 备用
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              支持 Chrome / Edge / Brave 等 Chromium 内核浏览器
            </p>
            <p className="mt-2 text-xs text-slate-300">
              CRX 安装失败时，可下载 ZIP 解压后选择加载已解压的扩展程序
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="关于" className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sky-500 text-sm font-semibold tracking-widest uppercase mb-3">
                关于项目
              </p>
              <h2 className="text-4xl font-light text-slate-900 leading-tight mb-6">
                由 Ruanftrix<br />独立制作
              </h2>
              <p className="text-slate-500 leading-relaxed mb-4">
                Xqvyrz 是 Ruanftrix 制作的一款极简浏览器新标签页。起初只是一个个人项目，旨在替代臃肿的新标签页扩展，后来演变成了一个开源作品。
              </p>
              <p className="text-slate-500 leading-relaxed">
                设计哲学来源于"减法美学"——界面上每多一个元素，就会多一份认知负担。Xqvyrz 的目标是让你打开新标签页时，感受到的是平静，而不是信息过载。
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-start gap-3">
                <a
                  href="https://github.com/RuanMingze/xqvyrz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition-all"
                >
                  <Github className="w-4 h-4" />
                  GitHub 仓库
                </a>
                <a
                  href="mailto:support@ruanftrix.cn"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 text-slate-600 text-sm font-medium hover:bg-white hover:shadow-sm transition-all"
                >
                  <Mail className="w-4 h-4" />
                  联系开发者
                </a>
              </div>
            </div>

            {/* Card */}
            <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-8 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 shadow-sm">
                  <img
                    src="https://luckycola.com.cn/public/imgs/luckycola_Imghub_forever_LeQR5Dt917828830693737077.png"
                    alt="Xqvyrz Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">Xqvyrz</h3>
                  <p className="text-slate-400 text-sm">极简搜索引擎主页</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { label: '制作者', value: 'Ruanftrix' },
                  {
                    label: 'GitHub',
                    value: 'RuanMingze/xqvyrz',
                    href: 'https://github.com/RuanMingze/xqvyrz',
                  },
                  {
                    label: '联系邮箱',
                    value: 'support@ruanftrix.cn',
                    href: 'mailto:support@ruanftrix.cn',
                  },
                  { label: '开源协议', value: 'MIT' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-2.5 border-b border-slate-50 last:border-0"
                  >
                    <span className="text-slate-400 text-sm">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={
                          item.href.startsWith('http') ? 'noopener noreferrer' : undefined
                        }
                        className="text-sky-600 text-sm font-medium hover:text-sky-700 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-slate-700 text-sm font-medium">
                        {item.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience / CTA */}
      <section id="体验" className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div
            className="relative rounded-3xl overflow-hidden p-12"
            style={{
              background:
                'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0c4a6e 100%)',
            }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl overflow-hidden mx-auto mb-6 shadow-xl">
                <img
                  src="https://luckycola.com.cn/public/imgs/luckycola_Imghub_forever_LeQR5Dt917828830693737077.png"
                  alt="Xqvyrz Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
                立即体验 Xqvyrz
              </h2>
              <p className="text-white/60 text-base mb-8 max-w-md mx-auto">
                访问在线版本，无需下载安装，直接在浏览器中体验极简搜索主页。
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://search.ruanftrix.cn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-slate-900 font-medium text-sm hover:bg-slate-100 transition-all shadow-lg hover:-translate-y-0.5"
                >
                  <Globe className="w-4 h-4" />
                  访问在线体验
                </a>
                <a
                  href="https://github.com/RuanMingze/xqvyrz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/10 border border-white/20 text-white font-medium text-sm hover:bg-white/20 transition-all"
                >
                  <Github className="w-4 h-4" />
                  查看源码
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-100">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full overflow-hidden bg-slate-100">
              <img
                src="https://luckycola.com.cn/public/imgs/luckycola_Imghub_forever_LeQR5Dt917828830693737077.png"
                alt="Xqvyrz Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-slate-500 text-sm font-medium tracking-wider uppercase">
              Xqvyrz
            </span>
          </div>
          <p className="text-slate-400 text-xs text-center">
            Made with care by{' '}
            <a
              href="https://github.com/RuanMingze/xqvyrz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Ruanftrix
            </a>
            {' · '}
            <a
              href="mailto:support@ruanftrix.cn"
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              support@ruanftrix.cn
            </a>
          </p>
          <a
            href="https://github.com/RuanMingze/xqvyrz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 text-xs transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
