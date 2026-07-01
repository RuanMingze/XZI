import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Xqvyrz — 极简搜索引擎主页',
  description: 'Xqvyrz 是一款极简风格的浏览器新标签页，提供搜索框、实时时钟、快速链接和壁纸自定义功能。由 Ruanftrix 制作。',
  openGraph: {
    title: 'Xqvyrz — 极简搜索引擎主页',
    description: 'Xqvyrz 是一款极简风格的浏览器新标签页，提供搜索框、实时时钟、快速链接和壁纸自定义功能。',
    images: [
      {
        url: 'https://luckycola.com.cn/public/imgs/luckycola_Imghub_forever_ApNjRAZC17828830284028184.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: 'https://luckycola.com.cn/public/imgs/luckycola_Imghub_forever_ApNjRAZC17828830284028184.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="font-sans">{children}</body>
    </html>
  );
}
