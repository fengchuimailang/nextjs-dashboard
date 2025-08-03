const fs = require('fs');
const path = require('path');

// 测试 HMR 的脚本
const testFile = path.join(__dirname, 'app', 'page.tsx');

console.log('🧪 开始 HMR 测试...');
console.log('📁 测试文件:', testFile);

// 读取当前文件内容
const currentContent = fs.readFileSync(testFile, 'utf8');

// 检查是否包含测试标记
if (currentContent.includes('HMR 测试')) {
  console.log('✅ 文件已包含 HMR 测试标记');
  
  // 添加时间戳来测试 HMR
  const timestamp = new Date().toLocaleTimeString();
  const newContent = currentContent.replace(
    /🚀 HMR 测试 - 如果你看到这行文字，说明 HMR 正在工作！/,
    `🚀 HMR 测试 - 如果你看到这行文字，说明 HMR 正在工作！ (更新时间: ${timestamp})`
  );
  
  // 写入新内容
  fs.writeFileSync(testFile, newContent);
  console.log('📝 已更新文件内容，时间戳:', timestamp);
  console.log('🔄 请检查浏览器是否自动刷新...');
  
  // 3秒后恢复原内容
  setTimeout(() => {
    const restoredContent = currentContent.replace(
      /🚀 HMR 测试 - 如果你看到这行文字，说明 HMR 正在工作！ \(更新时间: [^)]+\)/,
      '🚀 HMR 测试 - 如果你看到这行文字，说明 HMR 正在工作！'
    );
    fs.writeFileSync(testFile, restoredContent);
    console.log('🔄 已恢复原内容');
  }, 3000);
  
} else {
  console.log('❌ 未找到 HMR 测试标记');
} 