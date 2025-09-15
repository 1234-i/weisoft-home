export type Client = {
  id: string
  name: string
  logo: string
  description?: string
}

export const clients: Client[] = [
  {
    id: "shanghai-telecom",
    name: "上海电信",
    logo: "/images/clients/shanghai-telecom.png",
    description: "中国电信上海分公司"
  },
  {
    id: "china-unicom",
    name: "中国联通",
    logo: "/images/clients/china-unicom.png",
    description: "中国联合网络通信有限公司"
  },
  {
    id: "jiangsu-rural-bank",
    name: "江苏农商行",
    logo: "/images/clients/jiangsu-rural-bank.png",
    description: "江苏省农村商业银行"
  },
  {
    id: "bytedance",
    name: "字节跳动",
    logo: "/images/clients/bytedance.png",
    description: "北京字节跳动科技有限公司"
  }
]
