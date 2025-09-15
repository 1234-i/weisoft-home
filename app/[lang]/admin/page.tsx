"use client";
import { extractMultipleVideoThumbnails, isValidVideoUrl } from "@/lib/video-thumbnail";
import { Eye, EyeOff, Image, Lock, User } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  // 视频URL管理状态
  const [videoUrls, setVideoUrls] = useState({
    aiKnowledge: "",
    aiRecruitment: "",
    aiVideo: "",
    aiPpt: ""
  });

  // 视频封面状态
  const [thumbnails, setThumbnails] = useState({
    aiKnowledge: "",
    aiRecruitment: "",
    aiVideo: "",
    aiPpt: ""
  });

  const [extractingThumbnails, setExtractingThumbnails] = useState(false);

  // 登录后自动加载视频配置
  useEffect(() => {
    if (isLoggedIn) {
      loadVideosFromServer();
    }
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "weisoft" && password === "weisoft-zhouj") {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("用户名或密码错误");
    }
  };

  const handleVideoUrlChange = (key: string, value: string) => {
    setVideoUrls(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // 从服务器加载视频配置
  const loadVideosFromServer = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/videos');
      const result = await response.json();

      if (result.success) {
        // 处理新格式和旧格式的兼容性
        if (result.data.videos) {
          setVideoUrls(result.data.videos);
          setThumbnails(result.data.thumbnails || {
            aiKnowledge: "",
            aiRecruitment: "",
            aiVideo: "",
            aiPpt: ""
          });
        } else {
          // 旧格式兼容
          setVideoUrls(result.data);
          setThumbnails({
            aiKnowledge: "",
            aiRecruitment: "",
            aiVideo: "",
            aiPpt: ""
          });
        }
        setSaveMessage("视频配置加载成功");
      } else {
        setSaveMessage("加载视频配置失败: " + result.error);
      }
    } catch (error) {
      setSaveMessage("加载视频配置失败: 网络错误");
      console.error('加载视频配置失败:', error);
    } finally {
      setLoading(false);
      setTimeout(() => setSaveMessage(""), 3000);
    }
  };

  // 清除缓存
  const handleClearCache = () => {
    // 清除localStorage中的缓存
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('video_thumbnail_')) {
        localStorage.removeItem(key);
      }
    });

    // 清除当前的封面状态
    setThumbnails({
      aiKnowledge: "",
      aiRecruitment: "",
      aiVideo: "",
      aiPpt: ""
    });

    setSaveMessage("缓存已清除，可以重新提取封面");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  // 提取视频封面
  const handleExtractThumbnails = async () => {
    try {
      setExtractingThumbnails(true);
      setSaveMessage("正在提取视频封面，请稍候...");

      console.log('开始提取视频封面，当前视频URLs:', videoUrls);

      // 先清除相关缓存
      Object.entries(videoUrls).forEach(([_, url]) => {
        if (url) {
          try {
            const cacheKey = `video_thumbnail_${btoa(url)}`;
            localStorage.removeItem(cacheKey);
            console.log(`清除缓存: ${url}`);
          } catch (e) {
            console.log('清除缓存失败:', e);
          }
        }
      });

      const validUrls = Object.fromEntries(
        Object.entries(videoUrls).filter(([_, url]) => {
          const isValid = url && isValidVideoUrl(url);
          console.log(`URL验证 - ${_}: ${url} -> ${isValid}`);
          return isValid;
        })
      );

      console.log('有效的视频URLs:', validUrls);

      if (Object.keys(validUrls).length === 0) {
        setSaveMessage("没有有效的视频URL可以提取封面");
        return;
      }

      setSaveMessage(`正在提取 ${Object.keys(validUrls).length} 个视频的封面...`);

      const extractedThumbnails = await extractMultipleVideoThumbnails(validUrls);

      console.log('提取结果:', extractedThumbnails);

      // 强制更新封面状态
      setThumbnails({
        aiKnowledge: "",
        aiRecruitment: "",
        aiVideo: "",
        aiPpt: "",
        ...extractedThumbnails
      });

      const extractedCount = Object.keys(extractedThumbnails).length;
      const totalCount = Object.keys(validUrls).length;

      if (extractedCount === 0) {
        setSaveMessage(`提取失败：${totalCount} 个视频都无法提取封面，请检查视频链接是否可访问`);
      } else if (extractedCount < totalCount) {
        setSaveMessage(`部分成功：成功提取了 ${extractedCount}/${totalCount} 个视频封面`);
      } else {
        setSaveMessage(`全部成功：成功提取了 ${extractedCount} 个视频封面`);
      }

    } catch (error) {
      setSaveMessage("提取视频封面失败: " + (error as Error).message);
      console.error('提取视频封面失败:', error);
    } finally {
      setExtractingThumbnails(false);
      setTimeout(() => setSaveMessage(""), 8000);
    }
  };

  // 保存视频配置到服务器
  const handleSaveVideos = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/videos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          videoUrls,
          thumbnails,
          adminAuth: {
            username: "weisoft",
            password: "weisoft-zhouj"
          }
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSaveMessage("视频配置和封面保存成功！所有客户端现在都可以访问这些视频。");
      } else {
        setSaveMessage("保存失败: " + result.error);
      }
    } catch (error) {
      setSaveMessage("保存失败: 网络错误");
      console.error('保存视频配置失败:', error);
    } finally {
      setLoading(false);
      setTimeout(() => setSaveMessage(""), 5000);
    }
  };

  const handleLoadVideos = () => {
    loadVideosFromServer();
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center p-4">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-blue-400/20 p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <Lock className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">管理员登录</h1>
            <p className="text-gray-400">请输入管理员凭据</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-300 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                用户名
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="请输入用户名"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                密码
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="请输入密码"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              登录
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-blue-400/20 p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">视频管理后台</h1>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="px-4 py-2 bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition-colors"
            >
              退出登录
            </button>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  AI知识中台视频URL
                </label>
                <input
                  type="url"
                  value={videoUrls.aiKnowledge}
                  onChange={(e) => handleVideoUrlChange("aiKnowledge", e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="https://example.com/video1.mp4"
                />
                {thumbnails.aiKnowledge && (
                  <div className="mt-2">
                    <img
                      src={thumbnails.aiKnowledge}
                      alt="AI知识中台视频封面"
                      className="w-full h-24 object-cover rounded-lg border border-gray-600"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  AI智能招聘解决方案视频URL
                </label>
                <input
                  type="url"
                  value={videoUrls.aiRecruitment}
                  onChange={(e) => handleVideoUrlChange("aiRecruitment", e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="https://example.com/video2.mp4"
                />
                {thumbnails.aiRecruitment && (
                  <div className="mt-2">
                    <img
                      src={thumbnails.aiRecruitment}
                      alt="AI智能招聘解决方案视频封面"
                      className="w-full h-24 object-cover rounded-lg border border-gray-600"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  AI短视频IP解决方案视频URL
                </label>
                <input
                  type="url"
                  value={videoUrls.aiVideo}
                  onChange={(e) => handleVideoUrlChange("aiVideo", e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="https://example.com/video3.mp4"
                />
                {thumbnails.aiVideo && (
                  <div className="mt-2">
                    <img
                      src={thumbnails.aiVideo}
                      alt="AI短视频IP解决方案视频封面"
                      className="w-full h-24 object-cover rounded-lg border border-gray-600"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  AI PPT解决方案视频URL
                </label>
                <input
                  type="url"
                  value={videoUrls.aiPpt}
                  onChange={(e) => handleVideoUrlChange("aiPpt", e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="https://example.com/video4.mp4"
                />
                {thumbnails.aiPpt && (
                  <div className="mt-2">
                    <img
                      src={thumbnails.aiPpt}
                      alt="AI PPT解决方案视频封面"
                      className="w-full h-24 object-cover rounded-lg border border-gray-600"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* 保存消息显示 */}
            {saveMessage && (
              <div className={`p-4 rounded-lg border ${saveMessage.includes('成功')
                ? 'bg-green-500/20 border-green-500/50 text-green-300'
                : 'bg-red-500/20 border-red-500/50 text-red-300'
                }`}>
                {saveMessage}
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleClearCache}
                disabled={loading || extractingThumbnails}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                清除缓存
              </button>
              <button
                onClick={handleExtractThumbnails}
                disabled={loading || extractingThumbnails}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Image className="w-5 h-5" />
                {extractingThumbnails ? "提取封面中..." : "提取视频封面"}
              </button>
              <button
                onClick={handleSaveVideos}
                disabled={loading || extractingThumbnails}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "保存中..." : "保存到服务器"}
              </button>
              <button
                onClick={handleLoadVideos}
                disabled={loading || extractingThumbnails}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "加载中..." : "重新加载配置"}
              </button>
            </div>

            <div className="bg-gray-700/30 rounded-lg p-4">
              <h3 className="text-lg font-medium text-white mb-2">使用说明</h3>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• 请输入有效的视频URL地址（支持MP4、WebM等格式）</li>
                <li>• 建议使用OSS存储的视频链接以确保稳定播放</li>
                <li>• 如果封面没有更新，请先点击&ldquo;清除缓存&rdquo;再重新提取</li>
                <li>• 点击&ldquo;提取视频封面&rdquo;自动从视频中提取第一帧作为封面</li>
                <li>• 点击&ldquo;保存到服务器&rdquo;将配置和封面保存到服务器，所有客户端都可访问</li>
                <li>• 保存后的链接将在前端解决方案页面中使用</li>
                <li>• 视频默认显示封面，点击后全屏播放</li>
                <li>• 登录后会自动加载服务器上的最新配置</li>
                <li>• 封面提取可能需要几秒钟，请耐心等待</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
