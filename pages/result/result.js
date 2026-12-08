const attempts = require('../../utils/attempts')
// 流量主暂未开通，广告能力暂时停用。
// const ad = require('../../utils/ad')
const resultEngine = require('../../data/results')

Page({
  data: {
    topInset: 24,
    result: null,
    showFortune: false,
    available: 0
  },

  onLoad() {
    const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
    this.setData({ topInset: info.statusBarHeight || 24 })
    const result = attempts.getLatestResult()
    if (!result) {
      wx.showModal({
        title: '报告去旅行了',
        content: '先完成一次测评，就能在这里抓住你的隐藏人格。',
        showCancel: false,
        success: () => wx.reLaunch({ url: '/pages/index/index' })
      })
      return
    }
    this.setData({ result, showFortune: !!result.fortune })
    this.refreshAttempts()
  },

  onShow() {
    this.refreshAttempts()
  },

  refreshAttempts() {
    const state = attempts.ensureToday()
    this.setData({ available: attempts.available(state) })
  },

  goHome() {
    wx.reLaunch({ url: '/pages/index/index' })
  },

  retest() {
    if (this.data.available <= 0) {
      wx.showModal({
        title: '今日次数用完啦',
        content: '分享这份结果可获得额外测评次数，看看下一次会不会解锁隐藏款人格。',
        confirmText: '去分享',
        cancelText: '晚点再来'
      })
      return
    }
    wx.redirectTo({ url: '/pages/test/test' })
  },

  unlockFortuneFromShare() {
    if (this.data.result.fortune) return
    const result = Object.assign({}, this.data.result)
    result.fortune = resultEngine.randomFortune(result.createdAt + result.reportNo)
    attempts.setLatestResult(result)
    this.setData({ result, showFortune: true })
    const reward = attempts.rewardShare()
    this.refreshAttempts()
    setTimeout(() => {
      wx.showToast({
        title: reward.ok ? '好运已解锁，测评次数 +1' : '未来来信已送达 💌',
        icon: 'none'
      })
    }, 500)
  },

  rewardShare() {
    const reward = attempts.rewardShare()
    this.refreshAttempts()
    setTimeout(() => {
      wx.showToast({
        title: reward.ok ? '分享成功，测评次数 +1' : '今日分享奖励已领满',
        icon: 'none'
      })
    }, 500)
  },

  onShareAppMessage(res) {
    const purpose = res.target && res.target.dataset ? res.target.dataset.purpose : ''
    if (res.from === 'button' && purpose === 'fortune') {
      this.unlockFortuneFromShare()
    } else if (res.from === 'button') {
      this.rewardShare()
    }
    const result = this.data.result
    return {
      title: `我的隐藏人格是「${result.name}」，只有 ${result.rarity}% 的人和我同款`,
      path: `/pages/index/index?from=share&type=${encodeURIComponent(result.name)}&emoji=${encodeURIComponent(result.emoji)}&rarity=${result.rarity}`
    }
  },

  onShareTimeline() {
    const result = this.data.result
    return {
      title: `测出我是「${result.name}」，你会是什么？`,
      query: `from=share&type=${encodeURIComponent(result.name)}&emoji=${encodeURIComponent(result.emoji)}&rarity=${result.rarity}`
    }
  }
})
