 // WSL2 环境配置文件
// 用于解决 Next.js HMR 问题

// 设置环境变量
process.env.WATCHPACK_POLLING = 'true';
process.env.CHOKIDAR_USEPOLLING = 'true';
process.env.FAST_REFRESH = 'true';
process.env.NEXT_TELEMETRY_DISABLED = '1';

console.log('🔧 WSL2 环境配置已加载');
console.log('📝 环境变量设置:');
console.log('   - WATCHPACK_POLLING:', process.env.WATCHPACK_POLLING);
console.log('   - CHOKIDAR_USEPOLLING:', process.env.CHOKIDAR_USEPOLLING);
console.log('   - FAST_REFRESH:', process.env.FAST_REFRESH);