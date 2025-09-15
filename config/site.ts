import { SiteConfig } from "@/types/siteConfig";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";

const baseSiteConfig = {
  name: "上海未软人工智能科技有限公司",
  description:
    "专注服务于人工智能领域的科技公司，团队源于专业的AI知识咨询公司，60%成员拥有硕士及以上学历，80%人员从事产品、技术、研发工作。",
  url: "https://weisoft.ai",
  ogImage: "https://weisoft.ai/og.png",
  metadataBase: '/',
  keywords: ["人工智能", "AI解决方案", "知识中台", "智能招聘", "AI短视频", "AI PPT", "上海未软"],
  authors: [
    {
      name: "上海未软人工智能科技有限公司",
      url: "https://weisoft.ai",
    }
  ],
  creator: '@weisoft',
  openSourceURL: '/products',
  themeColors: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
  nextThemeColor: 'dark', // next-theme option: system | dark | light
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/logo.png",
  },
  headerLinks: [
    // 企业网站暂时不需要外部链接
  ],
  footerLinks: [
    { name: 'email', href: "mailto:280045739@qq.com", icon: MdEmail },
    { name: 'phone', href: "tel:15202152986", icon: MdPhone },
    { name: 'address', href: "https://maps.google.com/?q=上海市宝山区真陈路1000号1幢", icon: MdLocationOn },
  ],
  footerProducts: [
    { url: '/products', name: 'AI知识中台' },
    { url: '/products', name: 'AI智能招聘解决方案' },
    { url: '/products', name: 'AI短视频IP解决方案' },
    { url: '/products', name: 'AI PPT解决方案' },
  ],
  // 企业联系信息
  contact: {
    phone: "15202152986",
    qq: "280045739",
    email: "280045739@qq.com",
    address: "上海市宝山区真陈路1000号1幢"
  }
}

export const siteConfig: SiteConfig = {
  ...baseSiteConfig,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseSiteConfig.url,
    title: baseSiteConfig.name,
    images: [`${baseSiteConfig.url}/og.png`],
    description: baseSiteConfig.description,
    siteName: baseSiteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    site: baseSiteConfig.url,
    title: baseSiteConfig.name,
    description: baseSiteConfig.description,
    images: [`${baseSiteConfig.url}/og.png`],
    creator: baseSiteConfig.creator,
  },
}
