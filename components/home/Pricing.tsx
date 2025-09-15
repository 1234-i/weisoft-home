"use client";

import { CheckCircle, PlayCircle, Sparkles, Target, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { RoughNotation } from "react-rough-notation";

// 解决方案数据
const getSolutions = (langName: string) => {
  const solutions = {
    ZH: [
      {
        id: "ai-knowledge",
        name: "AI知识中台",
        description: "基于大语言模型的企业知识管理平台，实现知识的智能化存储、检索和应用。",
        features: [
          "完善流程编排工具",
          "多模态内容理解",
          "完善的团队权限控制",
          "实时问答服务"
        ],
        videoUrl: "/videos/ai-knowledge-demo.mp4",
        scenarios: [
          {
            title: "企业培训",
            description: "为员工提供个性化学习路径，提升培训效果",
            icon: "🎓"
          },
          {
            title: "决策支持",
            description: "整合多源数据，为管理层提供智能决策建议",
            icon: "📊"
          },
          {
            title: "知识管理",
            description: "构建企业知识图谱，实现知识资产数字化",
            icon: "🧠"
          }
        ]
      },
      {
        id: "ai-recruitment",
        name: "AI智能招聘解决方案",
        description: "利用AI技术优化招聘流程，提高人才匹配精度和招聘效率。",
        features: [
          "智能简历筛选",
          "候选人画像分析",
          "面试智能辅助",
          "人岗匹配算法"
        ],
        videoUrl: "/videos/ai-recruitment-demo.mp4",
        scenarios: [
          {
            title: "大型企业招聘",
            description: "处理海量简历，快速筛选优质候选人",
            icon: "🏢"
          },
          {
            title: "猎头公司",
            description: "精准匹配人才与岗位，提高成功率",
            icon: "🎯"
          },
          {
            title: "校园招聘",
            description: "批量处理应届生简历，识别潜力人才",
            icon: "🎓"
          }
        ]
      },
      {
        id: "ai-video",
        name: "AI短视频IP解决方案",
        description: "AI驱动的短视频内容创作平台，助力个人和企业打造专属IP形象。",
        features: [
          "AI虚拟主播",
          "智能内容生成",
          "多平台分发",
          "数据分析优化"
        ],
        videoUrl: "/videos/ai-video-demo.mp4",
        scenarios: [
          {
            title: "个人IP打造",
            description: "帮助创作者快速建立个人品牌形象",
            icon: "👤"
          },
          {
            title: "企业营销",
            description: "制作专业营销视频，提升品牌影响力",
            icon: "📢"
          },
          {
            title: "电商带货",
            description: "生成产品介绍视频，提高转化率",
            icon: "🛒"
          }
        ]
      },
      {
        id: "ai-ppt",
        name: "AI PPT解决方案",
        description: "智能PPT生成工具，一键创建专业演示文稿，提升工作效率。",
        features: [
          "智能模板匹配",
          "内容自动排版",
          "图表智能生成",
          "多语言支持"
        ],
        videoUrl: "/videos/ai-ppt-demo.mp4",
        scenarios: [
          {
            title: "商务演示",
            description: "快速生成专业商务汇报PPT",
            icon: "💼"
          },
          {
            title: "教育培训",
            description: "制作教学课件，提升教学效果",
            icon: "📚"
          },
          {
            title: "项目汇报",
            description: "自动生成项目进度和成果展示PPT",
            icon: "📈"
          }
        ]
      }
    ],
    EN: [
      {
        id: "ai-knowledge",
        name: "AI Knowledge Platform",
        description: "Enterprise knowledge management platform based on large language models for intelligent storage, retrieval, and application of knowledge.",
        features: [
          "Complete Process Orchestration Tools",
          "Multimodal Content Understanding",
          "Complete Team Permission Control",
          "Real-time Q&A Service"
        ],
        videoUrl: "/videos/ai-knowledge-demo.mp4",
        scenarios: [
          {
            title: "Enterprise Training",
            description: "Provide personalized learning paths for employees",
            icon: "🎓"
          },
          {
            title: "Decision Support",
            description: "Integrate multi-source data for intelligent decision-making",
            icon: "📊"
          },
          {
            title: "Knowledge Management",
            description: "Build enterprise knowledge graphs for digital assets",
            icon: "🧠"
          }
        ]
      },
      {
        id: "ai-recruitment",
        name: "AI Recruitment Solution",
        description: "Optimize recruitment processes using AI technology to improve talent matching accuracy and efficiency.",
        features: [
          "Intelligent Resume Screening",
          "Candidate Profile Analysis",
          "Interview AI Assistant",
          "Job Matching Algorithm"
        ],
        videoUrl: "/videos/ai-recruitment-demo.mp4",
        scenarios: [
          {
            title: "Enterprise Recruitment",
            description: "Process massive resumes and quickly screen quality candidates",
            icon: "🏢"
          },
          {
            title: "Headhunting",
            description: "Precisely match talents with positions",
            icon: "🎯"
          },
          {
            title: "Campus Recruitment",
            description: "Batch process graduate resumes and identify potential talents",
            icon: "🎓"
          }
        ]
      },
      {
        id: "ai-video",
        name: "AI Short Video IP Solution",
        description: "AI-driven short video content creation platform to help individuals and enterprises build exclusive IP images.",
        features: [
          "AI Virtual Anchor",
          "Intelligent Content Generation",
          "Multi-platform Distribution",
          "Data Analysis Optimization"
        ],
        videoUrl: "/videos/ai-video-demo.mp4",
        scenarios: [
          {
            title: "Personal IP Building",
            description: "Help creators quickly establish personal brand image",
            icon: "👤"
          },
          {
            title: "Enterprise Marketing",
            description: "Create professional marketing videos to enhance brand influence",
            icon: "📢"
          },
          {
            title: "E-commerce",
            description: "Generate product introduction videos to improve conversion rates",
            icon: "🛒"
          }
        ]
      },
      {
        id: "ai-ppt",
        name: "AI PPT Solution",
        description: "Intelligent PPT generation tool to create professional presentations with one click and improve work efficiency.",
        features: [
          "Smart Template Matching",
          "Automatic Content Layout",
          "Intelligent Chart Generation",
          "Multi-language Support"
        ],
        videoUrl: "/videos/ai-ppt-demo.mp4",
        scenarios: [
          {
            title: "Business Presentation",
            description: "Quickly generate professional business presentation PPTs",
            icon: "💼"
          },
          {
            title: "Education Training",
            description: "Create teaching courseware to improve teaching effectiveness",
            icon: "📚"
          },
          {
            title: "Project Report",
            description: "Automatically generate project progress and achievement PPTs",
            icon: "📈"
          }
        ]
      }
    ]
  };

  return solutions[langName.toUpperCase() as keyof typeof solutions] || solutions.ZH;
};

const Pricing = ({
  id,
  locale,
  langName,
}: {
  id: string;
  locale: any;
  langName: string;
}) => {
  const solutions = getSolutions(langName);
  const [activeSolution, setActiveSolution] = useState(solutions[0]);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoUrls, setVideoUrls] = useState({
    aiKnowledge: "",
    aiRecruitment: "",
    aiVideo: "",
    aiPpt: ""
  });

  const [thumbnails, setThumbnails] = useState({
    aiKnowledge: "",
    aiRecruitment: "",
    aiVideo: "",
    aiPpt: ""
  });
  const videoRef = useRef<HTMLVideoElement>(null);

  // 从服务器加载管理员设置的视频URL和封面
  useEffect(() => {
    const loadVideoConfig = async () => {
      try {
        const response = await fetch('/api/admin/videos');
        const result = await response.json();

        if (result.success && result.data) {
          // 处理新格式和旧格式的兼容性
          if (result.data.videos) {
            setVideoUrls(result.data.videos);
            setThumbnails(result.data.thumbnails || {
              aiKnowledge: "",
              aiRecruitment: "",
              aiVideo: "",
              aiPpt: ""
            });
          } else {
            // 旧格式兼容
            setVideoUrls(result.data);
            setThumbnails({
              aiKnowledge: "",
              aiRecruitment: "",
              aiVideo: "",
              aiPpt: ""
            });
          }
        }
      } catch (error) {
        console.error('加载视频配置失败:', error);
        // 如果服务器加载失败，尝试从localStorage加载作为备用
        const savedUrls = localStorage.getItem("adminVideoUrls");
        if (savedUrls) {
          setVideoUrls(JSON.parse(savedUrls));
        }
      }
    };

    loadVideoConfig();
  }, []);

  // 获取当前解决方案对应的视频URL
  const getCurrentVideoUrl = () => {
    const urlMap: { [key: string]: string } = {
      "ai-knowledge": videoUrls.aiKnowledge,
      "ai-recruitment": videoUrls.aiRecruitment,
      "ai-video": videoUrls.aiVideo,
      "ai-ppt": videoUrls.aiPpt
    };
    return urlMap[activeSolution.id] || "";
  };

  // 获取当前解决方案对应的视频封面
  const getCurrentThumbnail = () => {
    const thumbnailMap: { [key: string]: string } = {
      "ai-knowledge": thumbnails.aiKnowledge,
      "ai-recruitment": thumbnails.aiRecruitment,
      "ai-video": thumbnails.aiVideo,
      "ai-ppt": thumbnails.aiPpt
    };
    return thumbnailMap[activeSolution.id] || "";
  };

  // 处理视频播放
  const handleVideoPlay = () => {
    const videoUrl = getCurrentVideoUrl();
    if (videoUrl) {
      setIsVideoPlaying(true);
    } else {
      alert("管理员尚未设置此产品的演示视频");
    }
  };

  // 关闭全屏视频
  const handleCloseVideo = () => {
    setIsVideoPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <section
      id={id}
      className="py-20 px-4 relative overflow-hidden"
    >
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* 标题部分 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <RoughNotation type="highlight" show={true} color="#2563EB">
              <span className="text-white">{locale.title}</span>
            </RoughNotation>
          </h2>
          <h3 className="text-2xl md:text-3xl font-medium text-gray-300 mb-4">
            {locale.title2}
          </h3>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            {locale.description}
          </p>
        </div>

        {/* Tab导航 - 使用横线设计 */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-8 relative">
            {solutions.map((solution, index) => (
              <button
                key={solution.id}
                onClick={() => setActiveSolution(solution)}
                className={`relative px-6 py-4 text-lg font-medium transition-all duration-300 ${activeSolution.id === solution.id
                  ? "text-blue-400"
                  : "text-gray-400 hover:text-gray-200"
                  }`}
              >
                {solution.name}
                {/* 底部横线 */}
                <div
                  className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 ${activeSolution.id === solution.id ? "w-full" : "w-0"
                    }`}
                ></div>
              </button>
            ))}
          </div>
        </div>

        {/* 主要内容区域 - 1/3 简介 + 2/3 视频 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
          {/* 解决方案简介区域 - 占1/3 */}
          <div className="md:col-span-1">
            {/* 产品简介卡片 */}
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-blue-400/20 p-6 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-medium text-white">
                  {activeSolution.name}
                </h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                {activeSolution.description}
              </p>

              {/* 核心功能 */}
              <div className="space-y-3 flex-1 flex flex-col justify-center">
                <h4 className="text-lg font-medium text-blue-400 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  核心功能
                </h4>
                <ul className="space-y-2">
                  {activeSolution.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 产品演示视频区域 - 占2/3 */}
          <div className="md:col-span-2">
            <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-blue-400/20 overflow-hidden">
              {/* 视频封面或占位符 */}
              <div
                className="aspect-video relative cursor-pointer group overflow-hidden"
                onClick={handleVideoPlay}
              >
                {getCurrentThumbnail() ? (
                  // 显示视频封面
                  <>
                    <img
                      src={getCurrentThumbnail()}
                      alt={`${activeSolution.name} 视频封面`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* 封面上的遮罩层 */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
                  </>
                ) : (
                  // 默认渐变背景
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 group-hover:from-gray-700 group-hover:to-gray-800 transition-all duration-300"></div>
                )}

                {/* 播放按钮叠加层 */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <PlayCircle className="w-20 h-20 text-blue-400 mx-auto mb-4 group-hover:text-blue-300 transition-colors drop-shadow-lg" />
                    <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-lg">
                      {activeSolution.name} 产品演示
                    </h3>
                    <p className="text-gray-200 drop-shadow-lg">
                      {getCurrentVideoUrl() ? "点击播放查看详细功能演示" : "管理员尚未设置演示视频"}
                    </p>
                  </div>
                </div>
              </div>

              {/* 视频控制栏 */}
              <div className="p-4 bg-gray-900/80">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleVideoPlay}
                      className="w-10 h-10 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors"
                    >
                      <PlayCircle className="w-5 h-5 text-white" />
                    </button>
                    <span className="text-sm text-gray-300">
                      {getCurrentVideoUrl() ? "点击播放" : "暂无视频"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-400">高清</span>
                    <button className="text-gray-400 hover:text-white">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 应用场景区域 - 全宽度 */}
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-blue-400/20 p-8 mb-12">
          <h4 className="text-2xl font-medium text-purple-400 mb-8 flex items-center justify-center gap-3">
            <Target className="w-6 h-6" />
            应用场景
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeSolution.scenarios.map((scenario, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-blue-400/30 transition-colors">
                <span className="text-4xl mb-4">{scenario.icon}</span>
                <h5 className="text-lg font-medium text-white mb-3">{scenario.title}</h5>
                <p className="text-sm text-gray-400 leading-relaxed">{scenario.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 全屏视频播放器 */}
      {isVideoPlaying && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
          <div className="relative w-full h-full max-w-7xl max-h-full p-4">
            {/* 关闭按钮 */}
            <button
              onClick={handleCloseVideo}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* 视频播放器 */}
            <video
              ref={videoRef}
              src={getCurrentVideoUrl()}
              controls
              autoPlay
              className="w-full h-full object-contain"
              onError={() => {
                alert("视频加载失败，请检查视频链接是否有效");
                handleCloseVideo();
              }}
            >
              您的浏览器不支持视频播放。
            </video>
          </div>
        </div>
      )}
    </section>
  );
};

export default Pricing;
