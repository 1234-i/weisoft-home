# Docker 部署问题修复指南

## 问题概述

本文档记录了 WeisoftHome Next.js 应用在 Docker 容器化部署中遇到的两个关键问题及其解决方案。

## 修复的问题

### 1. Sharp 依赖缺失错误

**错误信息：**
```
⨯ Error: 'sharp' is required to be installed in standalone mode for the image optimization to function correctly. Read more at: https://nextjs.org/docs/messages/sharp-missing-in-production
```

**原因：**
- Next.js 在 standalone 输出模式下需要 sharp 库进行图片优化
- package.json 中缺少 sharp 依赖

**解决方案：**
- 在 package.json 的 dependencies 中添加了 `"sharp": "^0.33.0"`

### 2. 文件系统权限错误

**错误信息：**
```
写入视频配置失败: [Error: ENOENT: no such file or directory, open '/app/data/video-config.json'] {
  errno: -2,
  code: 'ENOENT',
  syscall: 'open',
  path: '/app/data/video-config.json'
}
```

**原因：**
- Docker 容器中 `/app/data` 目录不存在
- nextjs 用户没有对数据目录的写入权限
- 数据没有持久化配置

**解决方案：**
1. 在 Dockerfile 中创建数据目录并设置正确权限
2. 在 docker-compose 配置中添加卷挂载
3. 在部署脚本中确保本地数据目录存在

## 修改的文件

### 1. package.json
```json
{
  "dependencies": {
    // ... 其他依赖
    "sharp": "^0.33.0",
    // ... 其他依赖
  }
}
```

### 2. Dockerfile
```dockerfile
# 在 runner 阶段添加数据目录创建和权限设置
RUN mkdir -p /app/data && chown nextjs:nodejs /app/data && chmod 755 /app/data
```

### 3. docker-compose.yaml
```yaml
services:
  weisoft-home:
    # ... 其他配置
    volumes:
      # 挂载数据目录以持久化视频配置文件
      - ./data:/app/data
```

### 4. docker-compose.prod.yaml
```yaml
services:
  weisoft-home:
    # ... 其他配置
    volumes:
      # 挂载数据目录以持久化视频配置文件
      - ./data:/app/data
```

### 5. deploy.sh
在部署函数中添加了数据目录检查：
```bash
# 确保数据目录存在
log_info "确保数据目录存在..."
mkdir -p data
```

## 部署步骤

### 重新构建和部署

1. **安装新的依赖：**
   ```bash
   npm install
   ```

2. **重新构建 Docker 镜像：**
   ```bash
   ./deploy.sh build
   ```

3. **推送镜像到仓库：**
   ```bash
   ./deploy.sh push
   ```

4. **部署到开发环境：**
   ```bash
   ./deploy.sh deploy
   ```

5. **或者一键完成所有步骤：**
   ```bash
   ./deploy.sh all
   ```

### 生产环境部署

```bash
./deploy.sh prod
```

## 验证修复

### 1. 检查 Sharp 依赖
部署后，应用不再显示 sharp 相关错误信息。

### 2. 检查文件写入功能
1. 访问管理员页面：`http://your-domain/zh/admin`
2. 尝试保存视频配置
3. 确认配置保存成功且数据持久化

### 3. 检查数据持久化
1. 重启容器：`docker-compose restart`
2. 确认之前保存的配置仍然存在

## 技术细节

### Sharp 版本选择
- 选择 `^0.33.0` 版本，与 Next.js 14.1.0 兼容
- 支持 linux/amd64 平台的图片优化功能

### 权限设置
- 数据目录所有者：nextjs:nodejs (1001:1001)
- 权限：755 (rwxr-xr-x)
- 确保 nextjs 用户有读写权限

### 数据持久化
- 使用卷挂载 `./data:/app/data`
- 本地 data 目录映射到容器内 /app/data
- 容器重启后数据保持不变

## 注意事项

1. **首次部署**：确保本地存在 data 目录
2. **权限问题**：如果仍有权限问题，检查本地 data 目录权限
3. **数据备份**：定期备份 data 目录中的配置文件
4. **版本更新**：更新镜像时数据会自动保持

## 故障排除

### 如果仍然出现 Sharp 错误
1. 确认 package.json 中包含 sharp 依赖
2. 重新构建镜像：`./deploy.sh build`
3. 检查构建日志确认 sharp 正确安装

### 如果仍然出现文件写入错误
1. 检查本地 data 目录是否存在：`ls -la data/`
2. 检查容器内目录权限：`docker exec -it weisoft-home ls -la /app/`
3. 检查卷挂载是否正确：`docker inspect weisoft-home`

### 查看详细日志
```bash
# 查看应用日志
docker-compose logs -f weisoft-home

# 查看构建日志
docker build --no-cache -t test-image .
```

## 总结

通过以上修改，解决了：
1. ✅ Next.js standalone 模式下的 Sharp 依赖问题
2. ✅ Docker 容器中的文件系统权限问题
3. ✅ 数据持久化配置问题
4. ✅ 部署脚本的完善

现在应用可以在 Docker 环境中正常运行，并且具备与本地开发环境相同的功能。
