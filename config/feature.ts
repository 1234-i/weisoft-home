import { BarChart3, Database, FileText, LucideIcon, MessageCircle, Shield } from "lucide-react";
import { IconType } from "react-icons";

export const FEATURES_EN = [
  {
    title: "Conversational Assistant",
    content: "Knowledge-based universal assistant providing product guidance, professional knowledge base content, marketing assistance, and customer service support.",
    icon: MessageCircle,
  },
  {
    title: "Content Moderation",
    content: "Rule-based document content review including contract auditing, policy management, regulation updates and comparison, and general content proofreading.",
    icon: Shield,
  },
  {
    title: "Report Generation",
    content: "Template management with professional model integration, supporting enterprise reports, research reports, CSR reports, daily/weekly/monthly reports, and news briefings.",
    icon: FileText,
  },
  {
    title: "Knowledge Management",
    content: "Unstructured data governance and document key element extraction, including document retrieval, tagging and classification, multi-element extraction, and knowledge mining.",
    icon: Database,
  },
  {
    title: "Data Analysis",
    content: "Data querying, analysis, and chart generation with universal data analysis assistant, intelligent dashboards, and business intelligence to reduce manual costs.",
    icon: BarChart3,
  },
];

export const FEATURES_ZH = [
  {
    title: "对话助手",
    content: "基于知识库和接口调用的通用助手，提供产品使用指导、专业知识库内容、营销助手、客服助手等功能。",
    icon: MessageCircle,
  },
  {
    title: "内容审核",
    content: "基于规则的文档内容审查，包含合同审核、多项政策管理事体、规范制度更新并对比、通用文案纠错等功能。",
    icon: Shield,
  },
  {
    title: "报告生成",
    content: "模版管理与融合专业笔直模型，支持企业深度报告生成、劳务研报生成、企业社会责任报告、经营日/周/月报、资讯日报等。",
    icon: FileText,
  },
  {
    title: "知识管理",
    content: "非结构化数据治理，文档关键要素提取，包含文档检索、文档标签与分类、多要素提取、知识挖掘等功能。",
    icon: Database,
  },
  {
    title: "数据分析",
    content: "进行数据查询、分析、图表绘制，提供通用数据分析助手、智能看板、商情分析等功能，降低各类人工成本。",
    icon: BarChart3,
  },
];



interface FeaturesCollection {
  [key: `FEATURES_${string}`]: {
    title: string;
    content: string;
    icon: IconType | LucideIcon | string;
  }[];
}

export const ALL_FEATURES: FeaturesCollection = {
  FEATURES_EN,
  FEATURES_ZH,
}