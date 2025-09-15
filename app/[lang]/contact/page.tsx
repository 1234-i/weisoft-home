import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/lib/i18n";
import { Building, Clock, Mail, MapPin, MessageSquare, Phone, Send, User } from "lucide-react";

export default async function ContactPage({
  params: { lang },
}: {
  params: { lang: string };
}) {
  // 确保语言参数正确
  const currentLang = lang || 'zh';
  const locale = await getDictionary(currentLang);

  const contactInfo = [
    {
      icon: Phone,
      label: currentLang === "zh" ? "联系电话" : "Phone",
      value: siteConfig.contact?.phone || "15202152986",
      href: `tel:${siteConfig.contact?.phone || "15202152986"}`,
    },
    {
      icon: Mail,
      label: currentLang === "zh" ? "邮箱地址" : "Email",
      value: siteConfig.contact?.email || "280045739@qq.com",
      href: `mailto:${siteConfig.contact?.email || "280045739@qq.com"}`,
    },
    {
      icon: MapPin,
      label: currentLang === "zh" ? "公司地址" : "Address",
      value: siteConfig.contact?.address || "上海市宝山区真陈路1000号1幢",
      href: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.contact?.address || "上海市宝山区真陈路1000号1幢")}`,
    },
    {
      icon: Clock,
      label: currentLang === "zh" ? "工作时间" : "Business Hours",
      value: currentLang === "zh" ? "周一至周五 9:00-18:00" : "Mon-Fri 9:00-18:00",
      href: null,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* 页面标题 - 简化版 */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold glow-text mb-4">
          {currentLang === "zh" ? "联系我们" : "Contact Us"}
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          {currentLang === "zh"
            ? "专业AI解决方案，期待与您合作"
            : "Professional AI Solutions, Looking Forward to Cooperation"
          }
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* 联系信息卡片 - 简化版 */}
        <div className="space-y-4">
          {contactInfo.map((item, index) => (
            <Card key={index} className="tech-card neon-border hover:scale-105 transition-transform duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg">
                    <item.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-gray-300 hover:text-blue-400 transition-colors duration-200 text-sm block truncate"
                        target={item.href.startsWith('http') ? '_blank' : '_self'}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : ''}
                        title={item.value}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-300 text-sm truncate" title={item.value}>{item.value}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 联系表单 - 简化版 */}
        <Card className="tech-card neon-border">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl glow-text flex items-center gap-2">
              <Send className="w-5 h-5" />
              {currentLang === "zh" ? "快速联系" : "Quick Contact"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-3">
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-blue-400" />
                <input
                  type="text"
                  className="w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border border-blue-400/30 rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors duration-200 text-sm"
                  placeholder={currentLang === "zh" ? "姓名" : "Name"}
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-blue-400" />
                <input
                  type="email"
                  className="w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border border-blue-400/30 rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors duration-200 text-sm"
                  placeholder={currentLang === "zh" ? "邮箱" : "Email"}
                />
              </div>
            </div>

            <div className="relative">
              <Building className="absolute left-3 top-3 w-4 h-4 text-blue-400" />
              <input
                type="text"
                className="w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border border-blue-400/30 rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors duration-200 text-sm"
                placeholder={currentLang === "zh" ? "公司名称" : "Company"}
              />
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-blue-400" />
              <textarea
                rows={4}
                className="w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border border-blue-400/30 rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors duration-200 resize-none text-sm"
                placeholder={currentLang === "zh" ? "描述您的需求..." : "Describe your needs..."}
              />
            </div>

            <Button className="w-full shimmer-button py-2.5 text-sm font-semibold flex items-center justify-center gap-2">
              <Send className="w-4 h-4" />
              {currentLang === "zh" ? "发送" : "Send"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
