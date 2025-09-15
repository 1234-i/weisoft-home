"use client";
import { enterpriseClients } from "@/config/enterprise-clients";
import Image from "next/image";
import Marquee from "react-fast-marquee";

interface EnterpriseShowcaseProps {
  id?: string;
  langName?: string;
  locale: {
    title: string;
    description: string;
    stats: {
      companies: string;
      partners: string;
      fortune500: string;
    };
  };
}

const EnterpriseShowcase = ({ id, langName = "zh", locale }: EnterpriseShowcaseProps) => {
  // 根据语言获取企业名称
  const getClientName = (client: any) => {
    return langName === "en" && client.nameEn ? client.nameEn : client.name;
  };
  return (
    <section id={id} className="relative py-20 overflow-hidden">
      {/* 多层光环效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/8 via-purple-500/4 to-transparent"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-blue-400/8 via-purple-400/6 to-cyan-400/4 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-purple-500/10 to-blue-500/8 rounded-full blur-2xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent mb-6">
            {locale.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {locale.description}
          </p>
        </div>

        {/* 统计数据 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              100+
            </div>
            <div className="text-gray-300 text-lg">{locale.stats.companies}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              50+
            </div>
            <div className="text-gray-300 text-lg">{locale.stats.partners}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
              4+
            </div>
            <div className="text-gray-300 text-lg">{locale.stats.fortune500}</div>
          </div>
        </div>

        {/* 客户Logo滚动展示 */}
        <div className="relative overflow-hidden">
          {/* 渐变遮罩 */}
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-20 bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-20 bg-gradient-to-l from-gray-900 to-transparent z-10"></div>

          <Marquee
            direction="left"
            speed={50}
            pauseOnHover={true}
            gradient={false}
            className="py-6 md:py-8"
          >
            {enterpriseClients.map((client, index) => (
              <div
                key={`enterprise-${client.id}-${index}`}
                className="mx-8 group cursor-pointer"
                style={{ minWidth: '160px' }}
              >
                <div className="relative w-36 h-20 md:w-40 md:h-24 overflow-hidden rounded-xl group-hover:scale-105 transition-all duration-300">
                  {/* 玻璃流光溢彩背景 */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/15 to-cyan-500/20 backdrop-blur-md border border-white/30 rounded-xl"></div>

                  {/* 流光效果 */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>

                  {/* 彩虹边框效果 */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400/0 via-purple-400/60 to-cyan-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>

                  {/* 内容容器 */}
                  <div className="relative z-10 w-full h-full flex items-center justify-center p-3">
                    <Image
                      src={client.logo.replace('.png', '.svg')}
                      alt={`${getClientName(client)} logo`}
                      width={120}
                      height={60}
                      sizes="(max-width: 768px) 100px, 120px"
                      className="max-w-full max-h-full object-contain filter brightness-90 group-hover:brightness-110 transition-all duration-300"
                      onError={(e) => {
                        // 如果SVG加载失败，显示文字占位符
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `<span class="text-white/90 font-semibold text-xs md:text-sm text-center px-2 leading-tight">${getClientName(client)}</span>`;
                        }
                      }}
                    />
                  </div>

                  {/* 额外的光晕效果 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-400/10 via-transparent to-purple-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* 客户名称 - 仅在悬停时显示 */}
                <div className="text-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm text-gray-300 font-medium bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent group-hover:text-white transition-all duration-300">{getClientName(client)}</span>
                </div>
              </div>
            ))}
          </Marquee>
        </div>

        {/* 底部装饰线 */}
        <div className="mt-16 flex justify-center">
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseShowcase;
