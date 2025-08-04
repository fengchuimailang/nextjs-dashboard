import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // WSL2 环境下的 HMR 配置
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
  // 开发服务器配置
  experimental: {
    // ppr: 'incremental',
    // 启用更稳定的 HMR
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  // 确保在 WSL2 中正确绑定到所有网络接口
  devIndicators: {
    buildActivity: true,
    buildActivityPosition: 'bottom-right',
  },
};

export default nextConfig;
