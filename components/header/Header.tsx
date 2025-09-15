"use client";
import HeaderLinks from "@/components/header/HeaderLinks";
import { LangSwitcher } from "@/components/header/LangSwitcher";
import { siteConfig } from "@/config/site";
import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { CgClose } from "react-icons/cg";

// 直接导入翻译文件
import enTranslations from "@/locales/en.json";
import zhTranslations from "@/locales/zh.json";

// 导航链接配置
const navigationLinks = [
  { key: "Features" as keyof typeof zhTranslations.Navigation, href: "#Features" },
  { key: "Pricing" as keyof typeof zhTranslations.Navigation, href: "#solutions" },
  { key: "Testimonials" as keyof typeof zhTranslations.Navigation, href: "#Testimonials" },
];

const Header = () => {
  const params = useParams();
  const lang = (params.lang as string) || 'zh'; // 默认为中文

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 获取翻译
  const t = lang === 'zh' ? zhTranslations : enTranslations;
  return (
    <header className="py-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav className="relative z-50 flex justify-between items-center">
        {/* Left section */}
        <div className="flex items-center md:gap-x-12 flex-1">
          <Link
            href="/"
            aria-label="Landing Page Boilerplate"
            title="Landing Page Boilerplate"
            className="flex items-center space-x-1 font-bold"
          >
            <Image
              alt="Logo"
              src="/logo.svg"
              className="w-8 h-8"
              width={32}
              height={32}
            />
            <span className="hidden md:block bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent font-semibold animate-pulse">
              {t.CompanyName}
            </span>
          </Link>
        </div>

        {/* Center section - Navigation */}
        <ul className="hidden md:flex items-center justify-center gap-6 flex-1">
          {navigationLinks.map((link) => (
            <li key={link.key}>
              <Link
                href={lang === "en" || !lang ? link.href : `/${lang}${link.href}`}
                aria-label={t.Navigation[link.key]}
                title={t.Navigation[link.key]}
                className="tracking-wide transition-colors duration-200 font-normal hover:text-blue-400"
              >
                {t.Navigation[link.key]}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right section */}
        <div className="hidden md:flex items-center justify-end gap-x-6 flex-1">
          <HeaderLinks />
          <LangSwitcher />
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            aria-label="Open Menu"
            title="Open Menu"
            className="p-2 -mr-1 transition duration-200 rounded focus:outline-none focus:shadow-outline hover:bg-deep-purple-50 focus:bg-deep-purple-50"
            onClick={() => setIsMenuOpen(true)}
          >
            <MenuIcon />
          </button>
          {isMenuOpen && (
            <div className="absolute top-0 left-0 w-full z-50">
              <div className="p-5 bg-background border rounded shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <Link
                      href="/"
                      aria-label="Landing Page Boilerplate"
                      title="Landing Page Boilerplate"
                      className="inline-flex items-center"
                    >
                      <Image
                        alt={siteConfig.name}
                        src="/logo.svg"
                        className="w-8 h-8"
                        width={32}
                        height={32}
                      />
                      <span className="ml-2 text-xl font-bold tracking-wide text-gray-300">
                        {t.CompanyName}
                      </span>
                    </Link>
                  </div>
                  <div>
                    <button
                      aria-label="Close Menu"
                      title="Close Menu"
                      className="tracking-wide transition-colors duration-200 font-normal"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <CgClose />
                    </button>
                  </div>
                </div>
                <nav>
                  <ul className="space-y-4">
                    {navigationLinks.map((link) => (
                      <li key={link.key}>
                        <Link
                          href={lang === "en" || !lang ? link.href : `/${lang}${link.href}`}
                          aria-label={t.Navigation[link.key]}
                          title={t.Navigation[link.key]}
                          className="font-medium tracking-wide transition-colors duration-200 hover:text-blue-400"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {t.Navigation[link.key]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="pt-4">
                  <div className="flex items-center gap-x-5 justify-between">
                    <HeaderLinks />
                    <div className="flex items-center justify-end gap-x-5">
                      <LangSwitcher />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
