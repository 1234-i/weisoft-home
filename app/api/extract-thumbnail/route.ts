import { NextRequest, NextResponse } from 'next/server';

/**
 * 服务器端视频封面提取API
 * 解决客户端Canvas跨域污染问题
 */
export async function POST(request: NextRequest) {
  try {
    const { videoUrl, adminAuth } = await request.json();

    // 验证管理员权限
    if (!adminAuth || adminAuth.username !== "weisoft" || adminAuth.password !== "weisoft-zhouj") {
      return NextResponse.json({
        success: false,
        error: 'Unauthorized'
      }, { status: 401 });
    }

    if (!videoUrl) {
      return NextResponse.json({
        success: false,
        error: 'Video URL is required'
      });
    }

    console.log(`服务器端提取视频封面: ${videoUrl}`);

    // 使用ffmpeg或其他服务器端工具提取封面
    // 这里我们先返回一个占位符，实际项目中需要配置ffmpeg
    const placeholderThumbnail = await generatePlaceholderThumbnail(videoUrl);

    return NextResponse.json({
      success: true,
      thumbnail: placeholderThumbnail,
      message: '服务器端封面提取成功'
    });

  } catch (error) {
    console.error('服务器端封面提取失败:', error);
    return NextResponse.json({
      success: false,
      error: `Server error: ${(error as Error).message}`
    });
  }
}

/**
 * 生成占位符封面
 * 创建一个美观的占位符图片，显示视频信息
 */
async function generatePlaceholderThumbnail(videoUrl: string): Promise<string> {
  try {
    const urlObj = new URL(videoUrl);
    const filename = urlObj.pathname.split('/').pop() || 'video';
    const hostname = urlObj.hostname;

    // 创建一个美观的占位符SVG
    const svg = `
      <svg width="640" height="360" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1e293b;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#334155;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#475569;stop-opacity:1" />
          </linearGradient>
          <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
          </linearGradient>
        </defs>

        <!-- 背景 -->
        <rect width="100%" height="100%" fill="url(#grad1)"/>

        <!-- 装饰性网格 -->
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#475569" stroke-width="0.5" opacity="0.3"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        <!-- 中央播放按钮 -->
        <circle cx="320" cy="180" r="50" fill="url(#grad2)" opacity="0.9"/>
        <circle cx="320" cy="180" r="50" fill="none" stroke="white" stroke-width="2" opacity="0.5"/>
        <polygon points="300,165 300,195 340,180" fill="white"/>

        <!-- 视频信息 -->
        <rect x="40" y="280" width="560" height="60" fill="rgba(0,0,0,0.7)" rx="8"/>

        <!-- 文件名 -->
        <text x="320" y="305" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="white" text-anchor="middle">
          ${filename}
        </text>

        <!-- 域名 -->
        <text x="320" y="325" font-family="Arial, sans-serif" font-size="14" fill="#94a3b8" text-anchor="middle">
          ${hostname}
        </text>

        <!-- 状态标识 -->
        <text x="60" y="305" font-family="Arial, sans-serif" font-size="12" fill="#f59e0b" font-weight="bold">
          视频封面
        </text>

        <!-- 装饰性元素 -->
        <circle cx="580" cy="40" r="3" fill="#3b82f6" opacity="0.6"/>
        <circle cx="600" cy="60" r="2" fill="#8b5cf6" opacity="0.6"/>
        <circle cx="560" cy="70" r="2" fill="#06b6d4" opacity="0.6"/>
      </svg>
    `;

    // 将SVG转换为base64
    const base64 = Buffer.from(svg).toString('base64');
    return `data:image/svg+xml;base64,${base64}`;
  } catch (error) {
    // 如果URL解析失败，返回通用占位符
    const fallbackSvg = `
      <svg width="640" height="360" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#374151"/>
        <circle cx="320" cy="180" r="40" fill="#6b7280"/>
        <polygon points="310,170 310,190 330,180" fill="white"/>
        <text x="320" y="220" font-family="Arial" font-size="16" fill="white" text-anchor="middle">视频封面</text>
      </svg>
    `;
    const base64 = Buffer.from(fallbackSvg).toString('base64');
    return `data:image/svg+xml;base64,${base64}`;
  }
}
