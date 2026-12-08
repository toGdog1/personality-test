const attempts = require('../../utils/attempts')
const questionData = require('../../data/questions')
const resultEngine = require('../../data/results')

Page({
  data: {
    topInset: 24,
    currentIndex: 0,
    total: 22,
    progress: 5,
    question: null,
    selectedValue: '',
    isAdvancing: false
  },

  onLoad() {
    const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
    this.setData({ topInset: info.statusBarHeight || 24 })
    const draft = attempts.getDraft()
    if (draft && draft.answers) {
      this.answers = draft.answers
      this.currentIndex = draft.currentIndex || 0
      this.plan = this.hasIntroAnswers() ? questionData.buildPlan(this.answers) : questionData.introQuestions
    } else {
      if (!attempts.consume()) {
        wx.showModal({
          title: '今天的次数用完啦',
          content: '回到首页分享或看视频，就可以继续探索。',
          showCancel: false,
          success: () => wx.navigateBack()
        })
        return
      }
      this.answers = {}
      this.currentIndex = 0
      this.plan = questionData.introQuestions
    }
    this.renderQuestion()
  },

  hasIntroAnswers(answers) {
    const source = answers || this.answers || {}
    return ['constellation', 'gender', 'zodiac', 'rewind'].every(id => !!source[id])
  },

  renderQuestion() {
    const question = this.plan[this.currentIndex]
    if (!question) return
    const selected = this.answers[question.id]
    this.setData({
      currentIndex: this.currentIndex,
      progress: Math.max(4, Math.round(((this.currentIndex + 1) / 22) * 100)),
      question,
      selectedValue: selected ? selected.value : '',
      isAdvancing: false
    })
  },

  selectOption(event) {
    if (this.data.isAdvancing) return
    const index = Number(event.currentTarget.dataset.index)
    const option = this.data.question.options[index]
    if (!option) return
    this.answers[this.data.question.id] = option

    if (this.hasIntroAnswers()) {
      this.plan = questionData.buildPlan(this.answers)
      // 用户返回修改前置答案时，清掉已经不属于新支线的旧答案。
      const activeIds = this.plan.reduce((map, question) => {
        map[question.id] = true
        return map
      }, {})
      Object.keys(this.answers).forEach(id => {
        if (!activeIds[id]) delete this.answers[id]
      })
    }

    this.setData({ selectedValue: option.value, isAdvancing: true })
    this.saveDraft(this.currentIndex + 1)
    wx.vibrateShort && wx.vibrateShort({ type: 'light' })

    setTimeout(() => {
      if (this.currentIndex >= 21) {
        this.finishTest()
      } else {
        this.currentIndex += 1
        this.renderQuestion()
      }
    }, 360)
  },

  goBack() {
    if (this.data.isAdvancing) return
    if (this.currentIndex > 0) {
      this.currentIndex -= 1
      this.renderQuestion()
      this.saveDraft(this.currentIndex)
      return
    }
    this.confirmExit()
  },

  confirmExit() {
    wx.showModal({
      title: '先离开一会儿？',
      content: '你的答案已经自动保存，下次回来可以从这里继续。',
      cancelText: '继续答题',
      confirmText: '先歇会儿',
      success: res => {
        if (res.confirm) wx.navigateBack()
      }
    })
  },

  saveDraft(nextIndex) {
    attempts.setDraft({
      answers: this.answers,
      currentIndex: Math.min(nextIndex, 21),
      updatedAt: Date.now()
    })
  },

  finishTest() {
    wx.showLoading({ title: '正在偷看灵魂…', mask: true })
    const report = resultEngine.calculate(this.answers)
    const profile = {}
    ;['constellation', 'gender', 'zodiac', 'rewind'].forEach(id => {
      if (this.answers[id]) profile[id] = this.answers[id]
    })
    const result = Object.assign({}, report, {
      profile,
      createdAt: Date.now(),
      fortune: null
    })
    attempts.setLatestResult(result)
    attempts.clearDraft()
    this.completed = true
    setTimeout(() => {
      wx.hideLoading()
      wx.redirectTo({ url: '/pages/result/result?fresh=1' })
    }, 950)
  },

  onHide() {
    if (!this.completed && this.answers && this.data.question) this.saveDraft(this.currentIndex)
  },

  onUnload() {
    if (!this.completed && this.answers && this.data.question) this.saveDraft(this.currentIndex)
  }
})
