/**
 * 视频封面提取工具
 * 从视频URL提取第一帧作为封面图片
 */

export interface VideoThumbnailResult {
  success: boolean;
  thumbnail?: string; // base64 格式的图片数据
  error?: string;
}

/**
 * 从视频URL提取封面图片
 * @param videoUrl 视频URL
 * @param timeOffset 提取时间点（秒），默认为1秒
 * @param allowCrossOrigin 是否允许跨域，默认为true
 * @returns Promise<VideoThumbnailResult>
 */
export async function extractVideoThumbnail(
  videoUrl: string,
  timeOffset: number = 1,
  allowCrossOrigin: boolean = true
): Promise<VideoThumbnailResult> {
  return new Promise((resolve) => {
    try {
      // 创建视频元素
      const video = document.createElement('video');
      if (allowCrossOrigin) {
        video.crossOrigin = 'anonymous';
      }
      video.muted = true;
      video.playsInline = true;
      video.preload = 'metadata';

      // 创建canvas用于截图
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        resolve({
          success: false,
          error: 'Canvas context not available'
        });
        return;
      }

      // 视频加载完成后的处理
      video.addEventListener('loadedmetadata', () => {
        console.log(`视频元数据加载完成: ${videoUrl}, 尺寸: ${video.videoWidth}x${video.videoHeight}, 时长: ${video.duration}s`);

        // 设置canvas尺寸
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // 设置视频时间点
        const seekTime = Math.min(timeOffset, video.duration);
        console.log(`设置视频时间点: ${seekTime}s`);
        video.currentTime = seekTime;
      });

      // 视频可以播放时截取封面
      video.addEventListener('seeked', () => {
        console.log(`视频定位完成，开始截取封面: ${videoUrl}`);
        try {
          // 将视频帧绘制到canvas
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          // 转换为base64图片
          const thumbnail = canvas.toDataURL('image/jpeg', 0.8);
          console.log(`封面截取成功，大小: ${Math.round(thumbnail.length / 1024)}KB`);

          // 清理资源
          video.remove();
          canvas.remove();
          clearTimeout(timeout);

          resolve({
            success: true,
            thumbnail
          });
        } catch (error) {
          console.error('截取视频封面失败:', error);
          video.remove();
          canvas.remove();
          clearTimeout(timeout);
          resolve({
            success: false,
            error: `Failed to capture video frame: ${(error as Error).message}`
          });
        }
      });

      // 错误处理
      video.addEventListener('error', (e) => {
        console.error(`视频加载失败: ${videoUrl}`, e);
        const errorMsg = video.error ?
          `Video error code: ${video.error.code}, message: ${video.error.message}` :
          'Unknown video error';

        video.remove();
        canvas.remove();
        clearTimeout(timeout);

        resolve({
          success: false,
          error: `Failed to load video: ${errorMsg}`
        });
      });

      // 超时处理
      const timeout = setTimeout(() => {
        console.log(`视频封面提取超时: ${videoUrl}`);
        video.remove();
        canvas.remove();
        resolve({
          success: false,
          error: 'Video thumbnail extraction timeout (15 seconds)'
        });
      }, 15000); // 15秒超时

      // 成功时清除超时
      video.addEventListener('seeked', () => {
        clearTimeout(timeout);
      });

      // 开始加载视频
      console.log(`开始加载视频: ${videoUrl}, 跨域模式: ${allowCrossOrigin}`);
      video.src = videoUrl;
      video.load();

    } catch (error) {
      console.error('提取视频封面异常:', error);
      resolve({
        success: false,
        error: 'Unexpected error during thumbnail extraction'
      });
    }
  });
}

/**
 * 使用服务器端API提取视频封面
 * @param videoUrl 视频URL
 * @returns Promise<VideoThumbnailResult>
 */
export async function extractVideoThumbnailViaServer(
  videoUrl: string
): Promise<VideoThumbnailResult> {
  try {
    console.log(`尝试服务器端提取: ${videoUrl}`);

    const response = await fetch('/api/extract-thumbnail', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        videoUrl,
        adminAuth: {
          username: "weisoft",
          password: "weisoft-zhouj"
        }
      }),
    });

    const result = await response.json();

    if (result.success) {
      console.log('服务器端提取成功');
      return {
        success: true,
        thumbnail: result.thumbnail
      };
    } else {
      console.log(`服务器端提取失败: ${result.error}`);
      return {
        success: false,
        error: result.error
      };
    }
  } catch (error) {
    console.log(`服务器端提取异常: ${(error as Error).message}`);
    return {
      success: false,
      error: `Server extraction failed: ${(error as Error).message}`
    };
  }
}

/**
 * 带重试机制的视频封面提取
 * @param videoUrl 视频URL
 * @param timeOffset 提取时间点（秒）
 * @returns Promise<VideoThumbnailResult>
 */
export async function extractVideoThumbnailWithRetry(
  videoUrl: string,
  timeOffset: number = 1
): Promise<VideoThumbnailResult> {
  console.log(`开始提取视频封面: ${videoUrl}`);

  // 首先尝试跨域模式（OSS已配置CORS）
  console.log('尝试跨域模式提取（OSS已配置CORS）...');
  let result = await extractVideoThumbnail(videoUrl, timeOffset, true);

  // 如果跨域失败，尝试非跨域模式
  if (!result.success) {
    console.log(`跨域模式失败: ${result.error}`);
    console.log('尝试非跨域模式提取...');
    result = await extractVideoThumbnail(videoUrl, timeOffset, false);

    // 如果客户端方法都失败，最后尝试服务器端占位符
    if (!result.success) {
      console.log(`非跨域模式也失败: ${result.error}`);

      // 只有在Canvas污染或CORS错误时才使用服务器端占位符
      if (result.error?.includes('Tainted canvases') || result.error?.includes('CORS') || result.error?.includes('crossOrigin')) {
        console.log('检测到跨域问题，使用服务器端占位符...');
        result = await extractVideoThumbnailViaServer(videoUrl);
      }
    } else {
      console.log('非跨域模式提取成功');
    }
  } else {
    console.log('跨域模式提取成功');
  }

  return result;
}

/**
 * 批量提取多个视频的封面
 * @param videoUrls 视频URL数组
 * @returns Promise<Record<string, string>> 视频URL到封面base64的映射
 */
export async function extractMultipleVideoThumbnails(
  videoUrls: Record<string, string>
): Promise<Record<string, string>> {
  console.log('开始批量提取视频封面:', videoUrls);
  const thumbnails: Record<string, string> = {};

  // 并发提取所有视频封面
  const promises = Object.entries(videoUrls).map(async ([key, url]) => {
    if (!url) {
      console.log(`跳过空URL: ${key}`);
      return;
    }

    console.log(`开始处理视频 ${key}: ${url}`);

    try {
      // 强制重新提取，不使用缓存
      console.log(`强制重新提取封面: ${key}`);

      const result = await extractVideoThumbnailWithRetry(url);
      if (result.success && result.thumbnail) {
        console.log(`成功提取封面: ${key}`);
        thumbnails[key] = result.thumbnail;
        // 缓存成功提取的封面
        cacheThumbnail(url, result.thumbnail);
      } else {
        console.warn(`提取视频封面失败 (${key}):`, result.error);
      }
    } catch (error) {
      console.error(`提取视频封面异常 (${key}):`, error);
    }
  });

  await Promise.all(promises);
  console.log('批量提取完成，成功提取的封面数量:', Object.keys(thumbnails).length);
  return thumbnails;
}

/**
 * 检查URL是否为有效的视频格式
 * @param url 视频URL
 * @returns boolean
 */
export function isValidVideoUrl(url: string): boolean {
  if (!url) return false;

  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname.toLowerCase();

    // 检查常见视频格式
    const videoExtensions = ['.mp4', '.webm', '.ogg', '.avi', '.mov', '.wmv', '.flv', '.m4v'];
    return videoExtensions.some(ext => pathname.endsWith(ext));
  } catch {
    return false;
  }
}

/**
 * 从缓存中获取视频封面
 * @param videoUrl 视频URL
 * @returns string | null
 */
export function getCachedThumbnail(videoUrl: string): string | null {
  try {
    const cacheKey = `video_thumbnail_${btoa(videoUrl)}`;
    return localStorage.getItem(cacheKey);
  } catch {
    return null;
  }
}

/**
 * 缓存视频封面
 * @param videoUrl 视频URL
 * @param thumbnail base64图片数据
 */
export function cacheThumbnail(videoUrl: string, thumbnail: string): void {
  try {
    const cacheKey = `video_thumbnail_${btoa(videoUrl)}`;
    localStorage.setItem(cacheKey, thumbnail);
  } catch (error) {
    console.warn('缓存视频封面失败:', error);
  }
}

/**
 * 清理过期的缓存
 * @param maxAge 最大缓存时间（毫秒），默认7天
 */
export function cleanupThumbnailCache(maxAge: number = 7 * 24 * 60 * 60 * 1000): void {
  try {
    const now = Date.now();
    const keys = Object.keys(localStorage);

    keys.forEach(key => {
      if (key.startsWith('video_thumbnail_')) {
        try {
          const item = localStorage.getItem(key);
          if (item) {
            // 这里可以添加时间戳检查逻辑
            // 简化版本：如果缓存项过多，清理一些
            if (keys.length > 50) {
              localStorage.removeItem(key);
            }
          }
        } catch {
          localStorage.removeItem(key);
        }
      }
    });
  } catch (error) {
    console.warn('清理缓存失败:', error);
  }
}
