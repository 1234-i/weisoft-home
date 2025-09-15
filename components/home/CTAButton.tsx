"use client";

import { ArrowRight, Sparkles } from "lucide-react";

const CTAButton = ({ locale, langName }: { locale: any; langName: string }) => {

  return (
    <a
      href={`/${langName}/contact`}
      className="relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 group overflow-hidden"
    >
      {/* 光环绕效果 */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

      {/* 按钮内容 */}
      <div className="relative flex items-center gap-3">
        <Sparkles className="w-5 h-5" />
        <span>{locale.title}</span>
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
      </div>
    </a>
  );
};

export default CTAButton;
