// 生成企业logo占位符的脚本
// 这个脚本创建简单的SVG占位符，实际使用时需要替换为真实的企业logo

const fs = require('fs');
const path = require('path');

const enterprises = [
  { id: 'microsoft', name: 'Microsoft', color: '#00BCF2' },
  { id: 'google', name: 'Google', color: '#4285F4' },
  { id: 'apple', name: 'Apple', color: '#000000' },
  { id: 'amazon', name: 'Amazon', color: '#FF9900' },
  { id: 'openai', name: 'OpenAI', color: '#412991' },
  { id: 'nvidia', name: 'NVIDIA', color: '#76B900' },
  { id: 'anthropic', name: 'Anthropic', color: '#D4A574' },
  { id: 'meta', name: 'Meta', color: '#1877F2' },
  { id: 'netflix', name: 'Netflix', color: '#E50914' },
  { id: 'spotify', name: 'Spotify', color: '#1DB954' },
  { id: 'jpmorgan', name: 'JPMorgan', color: '#0066CC' },
  { id: 'stripe', name: 'Stripe', color: '#635BFF' },
  { id: 'paypal', name: 'PayPal', color: '#003087' },
  { id: 'verizon', name: 'Verizon', color: '#CD040B' },
  { id: 'att', name: 'AT&T', color: '#00A8E0' }
];

const logoDir = path.join(__dirname, '../public/images/enterprise-logos');

// 确保目录存在
if (!fs.existsSync(logoDir)) {
  fs.mkdirSync(logoDir, { recursive: true });
}

enterprises.forEach(enterprise => {
  const svgContent = `
<svg width="200" height="80" viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad-${enterprise.id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${enterprise.color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${enterprise.color};stop-opacity:0.7" />
    </linearGradient>
  </defs>
  <rect width="200" height="80" fill="url(#grad-${enterprise.id})" rx="8"/>
  <text x="100" y="45" font-family="Arial, sans-serif" font-size="16" font-weight="bold" 
        text-anchor="middle" fill="white">${enterprise.name}</text>
</svg>`.trim();

  const filePath = path.join(logoDir, `${enterprise.id}.svg`);
  fs.writeFileSync(filePath, svgContent);
  console.log(`Generated placeholder for ${enterprise.name}`);
});

console.log('All logo placeholders generated successfully!');
console.log('Note: These are temporary placeholders. Replace with actual enterprise logos.');
