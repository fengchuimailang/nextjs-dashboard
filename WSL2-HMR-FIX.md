# WSL2 中 Next.js HMR 问题解决方案

## 问题描述

在 WSL2 环境中运行 Next.js 开发服务器时，Hot Module Replacement (HMR) 经常不起作用，导致代码修改后页面不会自动刷新。

## 问题原因

1. **文件系统监听问题**：WSL2 的文件系统监听机制与原生 Linux 不同
2. **网络配置问题**：WSL2 的网络配置可能影响 WebSocket 连接
3. **端口转发问题**：WSL2 的端口转发可能影响 HMR 连接

## 解决方案

### 1. 使用优化后的配置文件

我们已经修改了 `next.config.ts` 文件，添加了针对 WSL2 的优化配置：

```typescript
const nextConfig: NextConfig = {
  reactStrictMode: true,
  webpack: (config, context) => {
    // 针对 WSL2 的文件监听配置
    config.watchOptions = {
      poll: 1000,
      aggregateTimeout: 300,
      ignored: ['**/node_modules', '**/.next', '**/.git']
    }
    
    // 确保在 WSL2 中正确处理文件路径
    if (context.isServer) {
      config.watchOptions = {
        ...config.watchOptions,
        poll: 1000,
      }
    }
    
    return config
  },
  experimental: {
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  devIndicators: {
    buildActivity: true,
    buildActivityPosition: 'bottom-right',
  },
};
```

### 2. 使用专门的启动脚本

运行以下命令启动优化后的开发服务器：

```bash
# 方法 1: 使用专门的 WSL2 脚本
./dev-wsl.sh

# 方法 2: 使用 npm/pnpm 脚本
pnpm run dev:wsl
```

### 3. 环境变量设置

脚本会自动设置以下环境变量：

```bash
export WATCHPACK_POLLING=true
export CHOKIDAR_USEPOLLING=true
export FAST_REFRESH=true
export NEXT_TELEMETRY_DISABLED=1
```

## 测试 HMR 功能

运行测试脚本来验证 HMR 是否正常工作：

```bash
node test-hmr.js
```

这个脚本会：
1. 修改 `app/page.tsx` 文件
2. 添加时间戳
3. 3秒后恢复原内容
4. 观察浏览器是否自动刷新

## 访问应用

- **WSL2 内部访问**: http://localhost:3000
- **Windows 访问**: http://[WSL2-IP]:3000

要获取 WSL2 IP 地址：
```bash
hostname -I
```

## 故障排除

如果 HMR 仍然不工作，请尝试：

1. **重启 WSL2**：
   ```bash
   # 在 Windows PowerShell 中运行
   wsl --shutdown
   ```

2. **清理缓存**：
   ```bash
   rm -rf .next
   rm -rf node_modules/.cache
   ```

3. **检查防火墙**：
   - 确保 Windows 防火墙允许端口 3000
   - 在 Windows 中访问 http://localhost:3000

4. **使用 Windows 浏览器**：
   - 在 Windows 中打开浏览器访问应用
   - WSL2 中的浏览器可能无法正确处理 WebSocket 连接

5. **检查网络配置**：
   ```bash
   # 检查 WSL2 网络状态
   ip addr show eth0
   ```

## 额外优化

### 1. 在 Windows 中设置端口转发

在 Windows PowerShell 中运行：

```powershell
netsh interface portproxy add v4tov4 listenport=3000 listenaddress=0.0.0.0 connectport=3000 connectaddress=$(wsl hostname -I)
```

### 2. 使用 WSL2 配置文件

在 Windows 用户目录创建 `.wslconfig` 文件：

```
[wsl2]
memory=4GB
processors=4
localhostForwarding=true
```

## 验证 HMR 工作

1. 启动开发服务器：`./dev-wsl.sh`
2. 在浏览器中打开应用
3. 修改 `app/page.tsx` 文件
4. 保存文件
5. 观察浏览器是否自动刷新

如果看到页面自动刷新，说明 HMR 已经正常工作！ 