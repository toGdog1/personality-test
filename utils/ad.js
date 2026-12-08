const config = require('../config')

let rewardedAd = null

function isConfigured() {
  return config.rewardedAdUnitId && !config.rewardedAdUnitId.includes('xxxx')
}

function showRewardedVideo(options) {
  const opts = options || {}
  if (!isConfigured() || !wx.createRewardedVideoAd) {
    wx.showModal({
      title: '开发体验模式 ✨',
      content: '正式上线后这里会播放激励视频。现在点击确定，模拟完整观看并解锁奖励。',
      confirmText: '模拟看完',
      success(res) {
        if (res.confirm && opts.onReward) opts.onReward()
      }
    })
    return
  }

  if (!rewardedAd) {
    rewardedAd = wx.createRewardedVideoAd({ adUnitId: config.rewardedAdUnitId })
  }

  const onClose = (res) => {
    rewardedAd.offClose(onClose)
    if (res && res.isEnded) {
      if (opts.onReward) opts.onReward()
    } else {
      wx.showToast({ title: '看完视频才能获得奖励哦', icon: 'none' })
      if (opts.onCancel) opts.onCancel()
    }
  }

  rewardedAd.onClose(onClose)
  rewardedAd.show().catch(() => rewardedAd.load().then(() => rewardedAd.show()).catch(() => {
    rewardedAd.offClose(onClose)
    wx.showToast({ title: '广告正在赶来的路上，请稍后再试', icon: 'none' })
  }))
}

module.exports = { showRewardedVideo }
