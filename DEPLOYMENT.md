# WeisoftHome Docker 部署指南

## 概述

本文档提供了 WeisoftHome Next.js 项目的完整 Docker 容器化和部署方案。

## 项目结构

```
.
├── Dockerfile                    # Docker 镜像构建文件
├── docker-compose.yaml          # 开发/测试环境配置
├── docker-compose.prod.yaml     # 生产环境配置
├── deploy.sh                    # 自动化部署脚本
├── nginx/
│   └── nginx.conf               # Nginx 反向代理配置
└── DEPLOYMENT.md                # 本文档
```

## 前置要求

- Docker 20.10+
- Docker Compose 2.0+
- 阿里云容器镜像服务访问权限

## 快速开始

### 1. 构建和推送镜像

```bash
# 使用自动化脚本（推荐）
./deploy.sh all

# 或者手动执行
./deploy.sh build
./deploy.sh push
./deploy.sh deploy
```

### 2. 手动构建镜像

```bash
# 构建镜像（使用淘宝镜像加速）
docker buildx build \
  --platform linux/amd64 \
  -f ./Dockerfile \
  -t registry.cn-shanghai.aliyuncs.com/weisoft/weisofthome:1.0.0 \
  --build-arg proxy=taobao \
  .

# 推送到阿里云
docker push registry.cn-shanghai.aliyuncs.com/weisoft/weisofthome:1.0.0
```

## 部署环境

### 开发/测试环境

```bash
# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

访问地址：http://localhost:3000

### 生产环境

```bash
# 启动生产环境
docker-compose -f docker-compose.prod.yaml up -d

# 或使用脚本
./deploy.sh prod
```

访问地址：http://localhost（通过 Nginx 代理）

## 配置说明

### Dockerfile 特性

- **多阶段构建**：优化镜像大小
- **淘宝镜像加速**：支持国内网络环境
- **Standalone 输出**：减少运行时依赖
- **非 root 用户**：提高安全性

### Docker Compose 配置

#### 开发环境 (docker-compose.yaml)
- 直接端口映射 3000:3000
- 基础健康检查
- 适中的资源限制

#### 生产环境 (docker-compose.prod.yaml)
- Nginx 反向代理
- 更严格的健康检查
- 更高的资源配置
- 完整的日志管理

### Nginx 配置

- **Gzip 压缩**：减少传输大小
- **静态资源缓存**：提高性能
- **健康检查端点**：/health
- **SSL 支持**：生产环境可启用

## 环境变量

### 应用环境变量

```bash
NODE_ENV=production
PORT=3000
HOSTNAME=0.0.0.0
NEXT_TELEMETRY_DISABLED=1
```

### 可选环境变量

```bash
# API 配置
NEXT_PUBLIC_API_URL=https://api.example.com

# 数据库配置（如需要）
DATABASE_URL=postgresql://user:password@db:5432/database
```

## 监控和日志

### 健康检查

```bash
# 检查应用健康状态
curl http://localhost:3000/

# 检查 Nginx 健康状态（生产环境）
curl http://localhost/health
```

### 日志查看

```bash
# 查看应用日志
docker-compose logs weisoft-home

# 查看 Nginx 日志（生产环境）
docker-compose -f docker-compose.prod.yaml logs nginx

# 实时日志
docker-compose logs -f
```

## 故障排除

### 常见问题

1. **端口冲突**
   ```bash
   # 修改 docker-compose.yaml 中的端口映射
   ports:
     - "3001:3000"  # 改为其他端口
   ```

2. **镜像拉取失败**
   ```bash
   # 检查阿里云镜像服务登录状态
   docker login registry.cn-shanghai.aliyuncs.com
   ```

3. **构建失败**
   ```bash
   # 清理 Docker 缓存
   docker system prune -a
   
   # 重新构建
   ./deploy.sh build
   ```

### 调试命令

```bash
# 进入容器调试
docker exec -it weisoft-home sh

# 查看容器资源使用
docker stats weisoft-home

# 查看容器详细信息
docker inspect weisoft-home
```

## 性能优化

### 镜像优化
- 使用 Alpine Linux 基础镜像
- 多阶段构建减少镜像大小
- .dockerignore 排除不必要文件

### 运行时优化
- Nginx 反向代理和缓存
- 资源限制防止过度消耗
- 健康检查确保服务可用性

## 安全考虑

- 非 root 用户运行应用
- 网络隔离（自定义网络）
- 资源限制防止 DoS
- 日志轮转防止磁盘满

## 扩展配置

### 添加数据库

取消注释 docker-compose.yaml 中的数据库配置：

```yaml
db:
  image: postgres:15-alpine
  # ... 其他配置
```

### 添加 Redis

取消注释 docker-compose.yaml 中的 Redis 配置：

```yaml
redis:
  image: redis:7-alpine
  # ... 其他配置
```

### SSL 证书

1. 将证书文件放在 `nginx/ssl/` 目录
2. 取消注释 nginx.conf 中的 HTTPS 配置
3. 重启 Nginx 服务

## 维护命令

```bash
# 更新镜像
./deploy.sh build push

# 重启服务
docker-compose restart

# 清理资源
./deploy.sh cleanup

# 备份数据（如有数据库）
docker exec postgres pg_dump -U user database > backup.sql
```

## 支持

如有问题，请检查：
1. Docker 和 Docker Compose 版本
2. 网络连接和防火墙设置
3. 阿里云镜像服务权限
4. 系统资源（内存、磁盘空间）
