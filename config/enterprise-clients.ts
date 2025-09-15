export type EnterpriseClient = {
  id: string
  name: string
  nameEn?: string
  logo: string
  category: 'tech' | 'ai' | 'internet' | 'finance' | 'telecom'
  description?: string
}

// 知名企业客户配置
export const enterpriseClients: EnterpriseClient[] = [
  // 电信运营商
  {
    id: "china-telecom",
    name: "中国电信",
    nameEn: "China Telecom",
    logo: "/images/enterprise-logos/china-telecom.png",
    category: "telecom",
    description: "中国领先的综合信息服务提供商"
  },
  {
    id: "china-unicom",
    name: "中国联通",
    nameEn: "China Unicom",
    logo: "/images/enterprise-logos/china-unicom.png",
    category: "telecom",
    description: "中国三大电信运营商之一"
  },
  // 科技公司
  {
    id: "bytedance",
    name: "字节跳动",
    nameEn: "ByteDance",
    logo: "/images/enterprise-logos/bytedance.png",
    category: "tech",
    description: "全球领先的内容科技公司"
  },
  {
    id: "neusoft",
    name: "东软集团",
    nameEn: "Neusoft Corporation",
    logo: "/images/enterprise-logos/neusoft.png",
    category: "tech",
    description: "中国领先的IT解决方案与服务供应商"
  },
  // 金融机构
  {
    id: "suzhou-rural-bank",
    name: "苏州农商行",
    nameEn: "Suzhou Rural Commercial Bank",
    logo: "/images/enterprise-logos/suzhou-rural-bank.png",
    category: "finance",
    description: "苏州地区重要的地方性银行"
  },
  // AI科技公司
  {
    id: "benyuanzhishu",
    name: "上海本原智数科技有限公司",
    nameEn: "Shanghai Benyuanzhishu Technology Co., Ltd.",
    logo: "/images/enterprise-logos/benyuanzhishu.png",
    category: "ai",
    description: "专注于人工智能技术研发与应用的科技公司"
  }
]

// 按类别分组的客户
export const clientsByCategory = {
  tech: enterpriseClients.filter(client => client.category === 'tech'),
  ai: enterpriseClients.filter(client => client.category === 'ai'),
  internet: enterpriseClients.filter(client => client.category === 'internet'),
  finance: enterpriseClients.filter(client => client.category === 'finance'),
  telecom: enterpriseClients.filter(client => client.category === 'telecom')
}
