const fs = require('fs');
const path = require('path');

// 企业信息
const enterprises = [
  { id: 'china-telecom', name: '中国电信', nameEn: 'China Telecom', color: '#0066CC' },
  { id: 'china-unicom', name: '中国联通', nameEn: 'China Unicom', color: '#E60012' },
  { id: 'bytedance', name: '字节跳动', nameEn: 'ByteDance', color: '#000000' },
  { id: 'neusoft', name: '东软集团', nameEn: 'Neusoft Corporation', color: '#0066CC' },
  { id: 'suzhou-rural-bank', name: '苏州农商行', nameEn: 'Suzhou Rural Commercial Bank', color: '#228B22' },
  { id: 'benyuanzhishu', name: '上海本原智数科技有限公司', nameEn: 'Shanghai Benyuanzhishu Technology Co., Ltd.', color: '#4169E1' }
];

// 创建SVG占位符
function createSVGPlaceholder(enterprise) {
  const svg = `<svg width="120" height="60" xmlns="http://www.w3.org/2000/svg">
  <rect width="120" height="60" fill="${enterprise.color}" rx="8"/>
  <text x="60" y="35" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="white" text-anchor="middle">${enterprise.name}</text>
</svg>`;

  return svg;
}

// 创建PNG占位符（简单的文本图片）
function createPNGPlaceholder(enterprise) {
  // 这里我们创建一个简单的SVG，然后保存为PNG格式的文件名
  // 实际上还是SVG内容，但文件扩展名是PNG
  const svg = `<svg width="120" height="60" xmlns="http://www.w3.org/2000/svg">
  <rect width="120" height="60" fill="${enterprise.color}" rx="8"/>
  <text x="60" y="30" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="white" text-anchor="middle">${enterprise.nameEn}</text>
  <text x="60" y="45" font-family="Arial, sans-serif" font-size="6" fill="white" text-anchor="middle">${enterprise.name}</text>
</svg>`;

  return svg;
}

// 确保目录存在
const logoDir = path.join(__dirname, '../public/images/enterprise-logos');
if (!fs.existsSync(logoDir)) {
  fs.mkdirSync(logoDir, { recursive: true });
}

// 生成所有企业的logo文件
enterprises.forEach(enterprise => {
  // 创建SVG文件
  const svgContent = createSVGPlaceholder(enterprise);
  fs.writeFileSync(path.join(logoDir, `${enterprise.id}.svg`), svgContent);

  // 创建PNG文件（实际上是SVG内容）
  const pngContent = createPNGPlaceholder(enterprise);
  fs.writeFileSync(path.join(logoDir, `${enterprise.id}.png`), pngContent);

  console.log(`Created logos for ${enterprise.name}`);
});

console.log('All enterprise logos created successfully!');
