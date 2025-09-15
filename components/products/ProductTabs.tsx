"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/config/products";
import { PlayCircle, Sparkles, Target } from "lucide-react";
import { useState } from "react";

interface ProductTabsProps {
  products: Product[];
  langName: string;
}

// 应用场景数据
const getApplicationScenarios = (productId: string, langName: string) => {
  const scenariosZH = {
    "knowledge-platform": [
      {
        title: "企业培训",
        description: "为员工提供个性化学习路径，提升培训效果",
        bgColor: "bg-gradient-to-r from-green-500/10 to-blue-500/10",
        borderColor: "border-green-400/20",
        textColor: "text-green-400"
      },
      {
        title: "决策支持",
        description: "整合多源数据，为管理层提供智能决策建议",
        bgColor: "bg-gradient-to-r from-orange-500/10 to-red-500/10",
        borderColor: "border-orange-400/20",
        textColor: "text-orange-400"
      },
      {
        title: "知识管理",
        description: "构建企业知识图谱，实现知识资产数字化",
        bgColor: "bg-gradient-to-r from-cyan-500/10 to-blue-500/10",
        borderColor: "border-cyan-400/20",
        textColor: "text-cyan-400"
      }
    ],
    "recruitment-solution": [
      {
        title: "大型企业招聘",
        description: "处理海量简历，快速筛选优质候选人",
        bgColor: "bg-gradient-to-r from-green-500/10 to-blue-500/10",
        borderColor: "border-green-400/20",
        textColor: "text-green-400"
      },
      {
        title: "猎头公司",
        description: "精准匹配人才与岗位，提高成功率",
        bgColor: "bg-gradient-to-r from-orange-500/10 to-red-500/10",
        borderColor: "border-orange-400/20",
        textColor: "text-orange-400"
      },
      {
        title: "校园招聘",
        description: "批量处理应届生简历，智能评估潜力",
        bgColor: "bg-gradient-to-r from-cyan-500/10 to-blue-500/10",
        borderColor: "border-cyan-400/20",
        textColor: "text-cyan-400"
      }
    ],
    "short-video-ip": [
      {
        title: "个人IP打造",
        description: "帮助个人创作者建立独特的IP形象",
        bgColor: "bg-gradient-to-r from-green-500/10 to-blue-500/10",
        borderColor: "border-green-400/20",
        textColor: "text-green-400"
      },
      {
        title: "企业营销",
        description: "为企业创建品牌短视频内容，提升影响力",
        bgColor: "bg-gradient-to-r from-orange-500/10 to-red-500/10",
        borderColor: "border-orange-400/20",
        textColor: "text-orange-400"
      },
      {
        title: "电商带货",
        description: "生成产品介绍视频，提高转化率",
        bgColor: "bg-gradient-to-r from-cyan-500/10 to-blue-500/10",
        borderColor: "border-cyan-400/20",
        textColor: "text-cyan-400"
      }
    ],
    "ppt-solution": [
      {
        title: "商务演示",
        description: "快速生成专业商务PPT，提升演示效果",
        bgColor: "bg-gradient-to-r from-green-500/10 to-blue-500/10",
        borderColor: "border-green-400/20",
        textColor: "text-green-400"
      },
      {
        title: "教育培训",
        description: "为教师和培训师提供教学课件制作工具",
        bgColor: "bg-gradient-to-r from-orange-500/10 to-red-500/10",
        borderColor: "border-orange-400/20",
        textColor: "text-orange-400"
      },
      {
        title: "项目汇报",
        description: "自动生成项目进度和成果展示PPT",
        bgColor: "bg-gradient-to-r from-cyan-500/10 to-blue-500/10",
        borderColor: "border-cyan-400/20",
        textColor: "text-cyan-400"
      }
    ]
  };

  const scenariosEN = {
    "knowledge-platform": [
      {
        title: "Enterprise Training",
        description: "Provide personalized learning paths for employees to improve training effectiveness",
        bgColor: "bg-gradient-to-r from-green-500/10 to-blue-500/10",
        borderColor: "border-green-400/20",
        textColor: "text-green-400"
      },
      {
        title: "Decision Support",
        description: "Integrate multi-source data to provide intelligent decision suggestions for management",
        bgColor: "bg-gradient-to-r from-orange-500/10 to-red-500/10",
        borderColor: "border-orange-400/20",
        textColor: "text-orange-400"
      },
      {
        title: "Knowledge Management",
        description: "Build enterprise knowledge graphs to digitize knowledge assets",
        bgColor: "bg-gradient-to-r from-cyan-500/10 to-blue-500/10",
        borderColor: "border-cyan-400/20",
        textColor: "text-cyan-400"
      }
    ],
    "recruitment-solution": [
      {
        title: "Large Enterprise Recruitment",
        description: "Process massive resumes and quickly screen quality candidates",
        bgColor: "bg-gradient-to-r from-purple-500/10 to-pink-500/10",
        borderColor: "border-purple-400/20",
        textColor: "text-purple-400"
      },
      {
        title: "Headhunting Companies",
        description: "Precisely match talents with positions to improve success rates",
        bgColor: "bg-gradient-to-r from-blue-500/10 to-cyan-500/10",
        borderColor: "border-blue-400/20",
        textColor: "text-blue-400"
      },
      {
        title: "Campus Recruitment",
        description: "Batch process graduate resumes and identify potential talents",
        bgColor: "bg-gradient-to-r from-green-500/10 to-teal-500/10",
        borderColor: "border-green-400/20",
        textColor: "text-green-400"
      }
    ],
    "video-ip": [
      {
        title: "Personal IP Building",
        description: "Help creators quickly establish personal brand image",
        bgColor: "bg-gradient-to-r from-pink-500/10 to-purple-500/10",
        borderColor: "border-pink-400/20",
        textColor: "text-pink-400"
      },
      {
        title: "Enterprise Marketing",
        description: "Create professional marketing videos to enhance brand influence",
        bgColor: "bg-gradient-to-r from-blue-500/10 to-indigo-500/10",
        borderColor: "border-blue-400/20",
        textColor: "text-blue-400"
      },
      {
        title: "E-commerce Live Streaming",
        description: "Generate product introduction videos to improve conversion rates",
        bgColor: "bg-gradient-to-r from-cyan-500/10 to-blue-500/10",
        borderColor: "border-cyan-400/20",
        textColor: "text-cyan-400"
      }
    ],
    "ppt-solution": [
      {
        title: "Business Presentation",
        description: "Quickly generate professional business PPTs to improve presentation effectiveness",
        bgColor: "bg-gradient-to-r from-green-500/10 to-blue-500/10",
        borderColor: "border-green-400/20",
        textColor: "text-green-400"
      },
      {
        title: "Education Training",
        description: "Provide teaching courseware creation tools for teachers and trainers",
        bgColor: "bg-gradient-to-r from-orange-500/10 to-red-500/10",
        borderColor: "border-orange-400/20",
        textColor: "text-orange-400"
      },
      {
        title: "Project Report",
        description: "Automatically generate project progress and achievement PPTs",
        bgColor: "bg-gradient-to-r from-cyan-500/10 to-blue-500/10",
        borderColor: "border-cyan-400/20",
        textColor: "text-cyan-400"
      }
    ]
  };

  const scenarios = langName === "zh" ? scenariosZH : scenariosEN;
  return scenarios[productId as keyof typeof scenarios] || [];
};

export function ProductTabs({ products, langName }: ProductTabsProps) {
  const [activeProduct, setActiveProduct] = useState(products[0]);

  return (
    <div className="space-y-8">
      {/* 顶部Tab导航 */}
      <div className="flex flex-wrap justify-center gap-2 p-2 bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-blue-400/20">
        {products.map((product) => (
          <button
            key={product.id}
            onClick={() => setActiveProduct(product)}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${activeProduct.id === product.id
              ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25"
              : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
          >
            {product.name}
          </button>
        ))}
      </div>

      {/* 主要内容区域 */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* 左侧：产品简介 */}
        <div className="space-y-6">
          <Card className="tech-card neon-border">
            <CardHeader>
              <CardTitle className="text-2xl glow-text bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                {activeProduct.name}
              </CardTitle>
              <CardDescription className="text-lg text-gray-300 leading-relaxed">
                {activeProduct.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 核心功能 */}
              <div>
                <h3 className="text-xl font-semibold mb-4 glow-text flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  核心功能
                </h3>
                <div className="grid gap-3">
                  {activeProduct.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-blue-400 rounded-full pulse-effect"></div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>



              {/* 联系咨询按钮 */}
              <div className="pt-6 border-t border-blue-400/30">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="shimmer-button px-6 py-3 font-semibold">
                    {langName === "zh" ? "立即咨询" : "Contact Now"}
                  </Button>
                  <Button variant="outline" size="lg" className="tech-card border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-6 py-3">
                    {langName === "zh" ? "了解更多" : "Learn More"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 右侧：介绍视频 */}
        <div className="space-y-6">
          <Card className="tech-card neon-border">
            <CardHeader>
              <CardTitle className="text-xl glow-text flex items-center gap-2">
                <PlayCircle className="w-6 h-6 text-blue-400" />
                产品演示
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* 视频展示区域 */}
              <div className="aspect-video bg-gradient-to-br from-gray-900/50 to-blue-900/30 rounded-xl flex items-center justify-center tech-card relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 animate-pulse"></div>
                <div className="text-center relative z-10">
                  <PlayCircle className="w-16 h-16 text-blue-400 mx-auto mb-4 pulse-effect cursor-pointer hover:scale-110 transition-transform duration-300" />
                  <p className="text-lg font-medium text-gray-200 mb-3">
                    {activeProduct.videoPlaceholder}
                  </p>
                  <Button variant="outline" className="shimmer-button border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-6 py-2">
                    {langName === "zh" ? "播放演示视频" : "Play Demo Video"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 应用场景卡片 */}
          <Card className="tech-card neon-border">
            <CardHeader>
              <CardTitle className="text-xl glow-text flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-400" />
                {langName === "zh" ? "应用场景" : "Application Scenarios"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {getApplicationScenarios(activeProduct.id, langName).map((scenario, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${scenario.bgColor} ${scenario.borderColor}`}>
                    <h4 className={`font-semibold mb-2 ${scenario.textColor}`}>{scenario.title}</h4>
                    <p className="text-sm text-gray-300">{scenario.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
