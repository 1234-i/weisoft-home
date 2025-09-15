import { mkdir, readFile, writeFile } from 'fs/promises';
import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';

// 数据存储路径
const DATA_DIR = join(process.cwd(), 'data');
const VIDEO_CONFIG_FILE = join(DATA_DIR, 'video-config.json');

// 确保数据目录存在
async function ensureDataDir() {
  try {
    await mkdir(DATA_DIR, { recursive: true });
  } catch (error) {
    // 目录已存在，忽略错误
  }
}

// 默认视频配置
const DEFAULT_CONFIG = {
  videos: {
    aiKnowledge: "",
    aiRecruitment: "",
    aiVideo: "",
    aiPpt: ""
  },
  thumbnails: {
    aiKnowledge: "",
    aiRecruitment: "",
    aiVideo: "",
    aiPpt: ""
  },
  lastUpdated: new Date().toISOString()
};

// 读取视频配置
async function readVideoConfig() {
  try {
    await ensureDataDir();
    const data = await readFile(VIDEO_CONFIG_FILE, 'utf-8');
    const config = JSON.parse(data);

    // 向后兼容：如果是旧格式，转换为新格式
    if (config.aiKnowledge !== undefined) {
      return {
        videos: {
          aiKnowledge: config.aiKnowledge || "",
          aiRecruitment: config.aiRecruitment || "",
          aiVideo: config.aiVideo || "",
          aiPpt: config.aiPpt || ""
        },
        thumbnails: {
          aiKnowledge: "",
          aiRecruitment: "",
          aiVideo: "",
          aiPpt: ""
        },
        lastUpdated: config.lastUpdated || new Date().toISOString()
      };
    }

    return config;
  } catch (error) {
    // 文件不存在，返回默认配置
    return DEFAULT_CONFIG;
  }
}

// 写入视频配置
async function writeVideoConfig(config: any) {
  try {
    await ensureDataDir();
    const configWithTimestamp = {
      ...config,
      lastUpdated: new Date().toISOString()
    };
    await writeFile(VIDEO_CONFIG_FILE, JSON.stringify(configWithTimestamp, null, 2));
    return true;
  } catch (error) {
    console.error('写入视频配置失败:', error);
    return false;
  }
}

// GET - 获取视频配置
export async function GET() {
  try {
    const config = await readVideoConfig();
    return NextResponse.json({
      success: true,
      data: config
    });
  } catch (error) {
    console.error('获取视频配置失败:', error);
    return NextResponse.json({
      success: false,
      error: '获取视频配置失败'
    }, { status: 500 });
  }
}

// POST - 保存视频配置
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { videoUrls, thumbnails, adminAuth } = body;

    // 简单的管理员验证
    if (!adminAuth || adminAuth.username !== 'weisoft' || adminAuth.password !== 'weisoft-zhouj') {
      return NextResponse.json({
        success: false,
        error: '管理员验证失败'
      }, { status: 401 });
    }

    // 验证视频URL格式
    const validatedConfig = {
      videos: {
        aiKnowledge: videoUrls?.aiKnowledge || "",
        aiRecruitment: videoUrls?.aiRecruitment || "",
        aiVideo: videoUrls?.aiVideo || "",
        aiPpt: videoUrls?.aiPpt || ""
      },
      thumbnails: {
        aiKnowledge: thumbnails?.aiKnowledge || "",
        aiRecruitment: thumbnails?.aiRecruitment || "",
        aiVideo: thumbnails?.aiVideo || "",
        aiPpt: thumbnails?.aiPpt || ""
      }
    };

    // 保存配置
    const success = await writeVideoConfig(validatedConfig);

    if (success) {
      return NextResponse.json({
        success: true,
        message: '视频配置保存成功',
        data: validatedConfig
      });
    } else {
      return NextResponse.json({
        success: false,
        error: '保存视频配置失败'
      }, { status: 500 });
    }
  } catch (error) {
    console.error('保存视频配置失败:', error);
    return NextResponse.json({
      success: false,
      error: '保存视频配置失败'
    }, { status: 500 });
  }
}

// PUT - 更新视频配置（与POST相同）
export async function PUT(request: NextRequest) {
  return POST(request);
}
