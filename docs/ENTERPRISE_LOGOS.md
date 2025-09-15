# 企业Logo替换指南

## 概述
本文档说明如何替换企业客户展示区域的logo图片。

## 当前状态
目前使用的是SVG占位符图片，位于 `/public/images/enterprise-logos/` 目录下。

## 需要替换的企业Logo

### 科技公司
- **Microsoft** - `/public/images/enterprise-logos/microsoft.svg`
- **Google** - `/public/images/enterprise-logos/google.svg`
- **Apple** - `/public/images/enterprise-logos/apple.svg`
- **Amazon** - `/public/images/enterprise-logos/amazon.svg`

### AI公司
- **OpenAI** - `/public/images/enterprise-logos/openai.svg`
- **NVIDIA** - `/public/images/enterprise-logos/nvidia.svg`
- **Anthropic** - `/public/images/enterprise-logos/anthropic.svg`

### 互联网企业
- **Meta** - `/public/images/enterprise-logos/meta.svg`
- **Netflix** - `/public/images/enterprise-logos/netflix.svg`
- **Spotify** - `/public/images/enterprise-logos/spotify.svg`

### 金融机构
- **JPMorgan Chase** - `/public/images/enterprise-logos/jpmorgan.svg`
- **Stripe** - `/public/images/enterprise-logos/stripe.svg`
- **PayPal** - `/public/images/enterprise-logos/paypal.svg`

### 电信运营商
- **Verizon** - `/public/images/enterprise-logos/verizon.svg`
- **AT&T** - `/public/images/enterprise-logos/att.svg`

## Logo要求

### 格式要求
- **推荐格式**: SVG（矢量图，可缩放）
- **备选格式**: PNG（透明背景）
- **尺寸**: 建议宽度200px，高度80px
- **背景**: 透明背景

### 设计要求
- Logo应该是企业的官方标识
- 颜色应该与深色背景形成良好对比
- 避免使用过于复杂的设计
- 确保在小尺寸下仍然清晰可见

## 替换步骤

1. **获取官方Logo**
   - 从企业官网下载官方logo
   - 或从品牌资源页面获取
   - 确保有使用权限

2. **处理Logo图片**
   - 转换为SVG或PNG格式
   - 调整尺寸为200x80px
   - 确保透明背景
   - 优化文件大小

3. **替换文件**
   - 将新logo文件放入 `/public/images/enterprise-logos/` 目录
   - 保持原有文件名
   - 如果格式不同，需要更新配置文件

4. **更新配置**
   - 如果更改了文件格式，需要更新 `/config/enterprise-clients.ts`
   - 修改对应的logo路径

## 配置文件说明

企业客户配置位于 `/config/enterprise-clients.ts`：

```typescript
{
  id: "microsoft",
  name: "Microsoft",
  logo: "/images/enterprise-logos/microsoft.png", // 更新这里的路径
  category: "tech",
  description: "全球领先的软件和云服务提供商"
}
```

## 法律注意事项

⚠️ **重要提醒**：
- 确保有权使用这些企业的logo
- 遵守各企业的品牌使用指南
- 如果是演示用途，建议使用虚构的企业名称
- 商业使用前请获得相应授权

## 备选方案

如果无法获得真实企业logo，可以考虑：
1. 使用虚构的企业名称和自制logo
2. 使用行业图标代替具体企业logo
3. 使用文字标识代替图片logo
4. 联系企业获取使用授权

## 技术支持

如果在替换过程中遇到问题，请检查：
- 文件路径是否正确
- 图片格式是否支持
- 文件大小是否合适
- 浏览器缓存是否需要清除
