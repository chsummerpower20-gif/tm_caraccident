const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      '/outapi': {
        target: 'https://roadsafety.tw',
        changeOrigin: true,
        pathRewrite: {
          '^/outapi': ''
        }
      }
    }
  }
})
