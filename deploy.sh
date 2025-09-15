#!/bin/bash

# WeisoftHome 部署脚本
# 使用方法: ./deploy.sh [build|push|deploy|all]

set -e

# 配置变量
IMAGE_NAME="registry.cn-shanghai.aliyuncs.com/weisoft/weisofthome"
VERSION="1.0.0"
PLATFORM="linux/amd64"
PROXY="taobao"

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 日志函数
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 检查Docker是否安装
check_docker() {
    if ! command -v docker &> /dev/null; then
        log_error "Docker 未安装，请先安装 Docker"
        exit 1
    fi
    
    if ! docker info &> /dev/null; then
        log_error "Docker 服务未启动，请启动 Docker 服务"
        exit 1
    fi
    
    log_success "Docker 环境检查通过"
}

# 构建Docker镜像
build_image() {
    log_info "开始构建 Docker 镜像..."
    log_info "镜像名称: ${IMAGE_NAME}:${VERSION}"
    log_info "目标平台: ${PLATFORM}"
    log_info "使用代理: ${PROXY}"
    
    # 确保buildx可用
    docker buildx create --use --name weisoft-builder 2>/dev/null || true
    
    # 构建镜像
    docker buildx build \
        --platform ${PLATFORM} \
        -f ./Dockerfile \
        -t ${IMAGE_NAME}:${VERSION} \
        -t ${IMAGE_NAME}:latest \
        --build-arg proxy=${PROXY} \
        --load \
        .
    
    log_success "Docker 镜像构建完成"
}

# 推送镜像到阿里云
push_image() {
    log_info "开始推送镜像到阿里云容器镜像服务..."
    
    # 推送版本标签
    docker push ${IMAGE_NAME}:${VERSION}
    log_success "推送版本标签 ${VERSION} 完成"
    
    # 推送latest标签
    docker push ${IMAGE_NAME}:latest
    log_success "推送 latest 标签完成"
    
    log_success "所有镜像推送完成"
}

# 部署应用
deploy_app() {
    log_info "开始部署应用..."

    # 检查docker-compose文件
    if [ ! -f "docker-compose.yaml" ]; then
        log_error "docker-compose.yaml 文件不存在"
        exit 1
    fi

    # 确保数据目录存在
    log_info "确保数据目录存在..."
    mkdir -p data
    
    # 停止现有容器
    log_info "停止现有容器..."
    docker-compose down 2>/dev/null || true
    
    # 拉取最新镜像
    log_info "拉取最新镜像..."
    docker-compose pull
    
    # 启动服务
    log_info "启动服务..."
    docker-compose up -d
    
    # 等待服务启动
    log_info "等待服务启动..."
    sleep 10
    
    # 检查服务状态
    if docker-compose ps | grep -q "Up"; then
        log_success "应用部署成功"
        log_info "访问地址: http://localhost:3000"
    else
        log_error "应用部署失败，请检查日志"
        docker-compose logs
        exit 1
    fi
}

# 生产环境部署
deploy_prod() {
    log_info "开始生产环境部署..."

    # 检查生产环境配置文件
    if [ ! -f "docker-compose.prod.yaml" ]; then
        log_error "docker-compose.prod.yaml 文件不存在"
        exit 1
    fi

    # 确保数据目录存在
    log_info "确保数据目录存在..."
    mkdir -p data
    
    # 停止现有容器
    log_info "停止现有生产环境容器..."
    docker-compose -f docker-compose.prod.yaml down 2>/dev/null || true
    
    # 拉取最新镜像
    log_info "拉取最新镜像..."
    docker-compose -f docker-compose.prod.yaml pull
    
    # 启动服务
    log_info "启动生产环境服务..."
    docker-compose -f docker-compose.prod.yaml up -d
    
    # 等待服务启动
    log_info "等待服务启动..."
    sleep 15
    
    # 检查服务状态
    if docker-compose -f docker-compose.prod.yaml ps | grep -q "Up"; then
        log_success "生产环境部署成功"
        log_info "访问地址: http://localhost"
    else
        log_error "生产环境部署失败，请检查日志"
        docker-compose -f docker-compose.prod.yaml logs
        exit 1
    fi
}

# 清理资源
cleanup() {
    log_info "清理未使用的 Docker 资源..."
    docker system prune -f
    log_success "清理完成"
}

# 显示帮助信息
show_help() {
    echo "WeisoftHome 部署脚本"
    echo ""
    echo "使用方法:"
    echo "  ./deploy.sh [命令]"
    echo ""
    echo "可用命令:"
    echo "  build      - 构建 Docker 镜像"
    echo "  push       - 推送镜像到阿里云"
    echo "  deploy     - 部署到开发/测试环境"
    echo "  prod       - 部署到生产环境"
    echo "  all        - 执行完整流程 (build + push + deploy)"
    echo "  cleanup    - 清理未使用的 Docker 资源"
    echo "  help       - 显示此帮助信息"
    echo ""
    echo "示例:"
    echo "  ./deploy.sh build"
    echo "  ./deploy.sh all"
    echo "  ./deploy.sh prod"
}

# 主函数
main() {
    case "${1:-help}" in
        "build")
            check_docker
            build_image
            ;;
        "push")
            check_docker
            push_image
            ;;
        "deploy")
            check_docker
            deploy_app
            ;;
        "prod")
            check_docker
            deploy_prod
            ;;
        "all")
            check_docker
            build_image
            push_image
            deploy_app
            ;;
        "cleanup")
            check_docker
            cleanup
            ;;
        "help"|*)
            show_help
            ;;
    esac
}

# 执行主函数
main "$@"
