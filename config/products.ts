export type Product = {
  id: string
  name: string
  description: string
  features: string[]
  videoPlaceholder?: string
}

export const products: Product[] = [
  {
    id: "knowledge-platform",
    name: "AI知识中台",
    description: "整合行业知识，支持业务决策，赋能内部培训",
    features: [
      "智能知识图谱构建",
      "多源数据整合分析",
      "个性化知识推荐",
      "智能问答系统",
      "知识质量评估",
      "培训内容自动生成"
    ],
    videoPlaceholder: "AI知识中台演示视频"
  },
  {
    id: "recruitment-solution",
    name: "AI智能招聘解决方案",
    description: "智能简历筛选，候选人匹配，招聘流程自动化",
    features: [
      "智能简历解析与筛选",
      "候选人技能匹配",
      "面试安排自动化",
      "招聘数据分析",
      "人才画像构建",
      "招聘效果评估"
    ],
    videoPlaceholder: "AI智能招聘解决方案演示视频"
  },
  {
    id: "short-video-ip",
    name: "AI短视频IP解决方案",
    description: "IP人设定位，内容脚本生成，短视频剪辑辅助",
    features: [
      "IP人设智能定位",
      "内容脚本自动生成",
      "视频剪辑智能辅助",
      "热点话题挖掘",
      "数据效果分析",
      "多平台内容适配"
    ],
    videoPlaceholder: "AI短视频IP解决方案演示视频"
  },
  {
    id: "ppt-solution",
    name: "AI PPT解决方案",
    description: "智能PPT模板生成，结构化内容布局，多风格适配",
    features: [
      "智能模板生成",
      "内容结构化布局",
      "多风格主题适配",
      "图表自动生成",
      "演讲稿智能配套",
      "版式优化建议"
    ],
    videoPlaceholder: "AI PPT解决方案演示视频"
  }
]
