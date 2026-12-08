const attempts = require('./utils/attempts')

App({
  globalData: {
    appName: '心灵奇遇局'
  },

  onLaunch() {
    attempts.ensureToday()
  }
})
