import { ProductTabs } from "@/components/products/ProductTabs";
import { products } from "@/config/products";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/lib/i18n";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `产品中心 - ${siteConfig.name}`,
  description: "了解我们的AI产品解决方案：知识中台、智能招聘、短视频IP、PPT解决方案",
  keywords: ["AI产品", "知识中台", "智能招聘", "短视频", "PPT解决方案"],
};

export default async function ProductsPage({
  params: { lang },
}: {
  params: { lang: string };
}) {
  const currentLang = lang || 'zh';
  const locale = await getDictionary(currentLang);
  return (
    <div className="container mx-auto px-4 py-16">
      {/* 页面标题 */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-6">
          {currentLang === "zh" ? "AI产品解决方案" : "AI Product Solutions"}
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          {currentLang === "zh"
            ? "基于先进的人工智能技术，为企业提供全方位的智能化解决方案"
            : "Based on advanced artificial intelligence technology, providing comprehensive intelligent solutions for enterprises"
          }
        </p>
      </div>

      {/* 产品展示区域 */}
      <ProductTabs products={products} langName={currentLang} />
    </div>
  );
}
