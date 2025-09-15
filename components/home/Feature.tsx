import { ALL_FEATURES } from "@/config/feature";
import React from "react";

const Feature = ({
  id,
  locale,
  langName,
}: {
  id: string;
  locale: any;
  langName: string;
}) => {
  const FEATURES = ALL_FEATURES[`FEATURES_${langName.toUpperCase()}`];

  return (
    <section
      id={id}
      className="py-20 px-4 relative overflow-hidden"
    >
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-cyan-900/20"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* 标题部分 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent mb-6 glow-text">
            {locale.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* 应用场景网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES?.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative"
            >
              {/* 卡片容器 */}
              <div className="relative p-8 h-full bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-blue-400/20 hover:border-blue-400/40 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/25 tech-card">
                {/* 渐变背景 */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* 图标容器 */}
                <div className="relative z-10 mb-6">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center border border-blue-400/30 group-hover:border-blue-400/60 transition-all duration-300">
                    {feature.icon && typeof feature.icon === "string" ? (
                      <span className="text-2xl text-blue-400">{feature.icon}</span>
                    ) : (
                      React.createElement(feature.icon, {
                        className: "text-2xl text-blue-400 group-hover:text-blue-300 transition-colors duration-300"
                      })
                    )}
                  </div>
                </div>

                {/* 内容 */}
                <div className="relative z-10 text-center">
                  <h3 className="text-xl font-semibold text-white mb-4 glow-text">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-sm">
                    {feature.content}
                  </p>
                </div>

                {/* 装饰性元素 */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full pulse-effect opacity-60"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feature;
