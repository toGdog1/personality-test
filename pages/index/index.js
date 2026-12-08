const attempts = require('../../utils/attempts')
const ad = require('../../utils/ad')

Page({
  data: {
    topInset: 24,
    available: 1,
    freeUsed: false,
    bonus: 0,
    shareRewards: 0,
    hasDraft: false,
    latest: null,
    sharedTeaser: null,
    sharing: false,
    showRecharge: false
  },

  onLoad(options) {
    const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
    this.setData({ topInset: info.statusBarHeight || 24 })
    if (options && options.from === 'share' && options.type) {
      this.setData({
        sharedTeaser: {
          emoji: decodeURIComponent(options.emoji || '🔮'),
          type: decodeURIComponent(options.type),
          rarity: options.rarity || '12'
        }
      })
    }
  },

  onShow() {
    this.refreshState()
  },

  refreshState() {
    const state = attempts.ensureToday()
    this.setData({
      available: attempts.available(state),
      freeUsed: state.freeUsed,
      bonus: state.bonus || 0,
      shareRewards: state.shareRewards || 0,
      hasDraft: !!attempts.getDraft(),
      latest: attempts.getLatestResult(),
      showRecharge: attempts.available(state) <= 0 && !attempts.getDraft()
    })
  },

  startTest() {
    if (this.data.hasDraft) {
      wx.navigateTo({ url: '/pages/test/test' })
      return
    }
    if (this.data.available <= 0) {
      wx.showModal({
        title: '今日灵魂扫描已用完',
        content: '分享给朋友或看一小段视频，就能再获得 1 次测评机会。',
        confirmText: '知道啦',
        showCancel: false
      })
      return
    }
    wx.navigateTo({ url: '/pages/test/test' })
  },

  openLatest() {
    wx.navigateTo({ url: '/pages/result/result' })
  },

  watchAdForAttempt() {
    ad.showRewardedVideo({
      onReward: () => {
        attempts.rewardAd()
        this.refreshState()
        wx.showToast({ title: '测评次数 +1 ✨', icon: 'none' })
      }
    })
  },

  rewardShare() {
    if (this.data.sharing) return
    this.setData({ sharing: true })
    const reward = attempts.rewardShare()
    this.refreshState()
    setTimeout(() => this.setData({ sharing: false }), 800)
    setTimeout(() => {
      wx.showToast({
        title: reward.ok ? '分享能量已到账，次数 +1' : '今日分享奖励已领满',
        icon: 'none'
      })
    }, 500)
  },

  onShareAppMessage(res) {
    if (res.from === 'button') this.rewardShare()
    const latest = this.data.latest
    if (latest) {
      return {
        title: `测出我是「${latest.name}」，仅 ${latest.rarity}% 的人和我同频`,
        path: `/pages/index/index?from=share&type=${encodeURIComponent(latest.name)}&emoji=${encodeURIComponent(latest.emoji)}&rarity=${latest.rarity}`
      }
    }
    return {
      title: '我刚被这个测试说中了，你敢来看看自己的隐藏人格吗？',
      path: '/pages/index/index?from=share&type=神秘人格&emoji=🔮&rarity=12'
    }
  },

  onShareTimeline() {
    return {
      title: '22 道题，看看你的灵魂到底是什么隐藏款',
      query: 'from=share&type=神秘人格&emoji=🔮&rarity=12'
    }
  }
})
