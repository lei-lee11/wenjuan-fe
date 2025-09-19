module.exports = {
  devServer: {
    port: 8000,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,      // 必需：改变Origin头
        secure: false,           // 可选：如果是HTTPS需要设置
        logLevel: 'debug',       // 可选：开启调试日志
        // 可选：路径重写，如果后端不需要/api前缀
        // pathRewrite: {
        //   '^/api': ''
        // }
      }
    }
  }
}