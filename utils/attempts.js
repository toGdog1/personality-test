const KEY = 'personality_attempts_v1'
const DRAFT_KEY = 'personality_test_draft_v1'
const RESULT_KEY = 'personality_latest_result_v1'

function todayKey() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function freshState() {
  return {
    day: todayKey(),
    freeUsed: false,
    bonus: 0,
    shareRewards: 0,
    adRewards: 0
  }
}

function ensureToday() {
  let state = wx.getStorageSync(KEY)
  if (!state || state.day !== todayKey()) {
    state = freshState()
    wx.setStorageSync(KEY, state)
  }
  return state
}

function save(state) {
  wx.setStorageSync(KEY, state)
  return state
}

function available(state) {
  const value = state || ensureToday()
  return (value.freeUsed ? 0 : 1) + Number(value.bonus || 0)
}

function consume() {
  const state = ensureToday()
  if (!state.freeUsed) {
    state.freeUsed = true
  } else if (state.bonus > 0) {
    state.bonus -= 1
  } else {
    return false
  }
  save(state)
  return true
}

function rewardShare() {
  const state = ensureToday()
  if (state.shareRewards >= 2) return { ok: false, state, reason: 'limit' }
  state.shareRewards += 1
  state.bonus += 1
  save(state)
  return { ok: true, state }
}

function rewardAd() {
  const state = ensureToday()
  state.adRewards += 1
  state.bonus += 1
  save(state)
  return state
}

function setDraft(draft) {
  wx.setStorageSync(DRAFT_KEY, draft)
}

function getDraft() {
  return wx.getStorageSync(DRAFT_KEY) || null
}

function clearDraft() {
  wx.removeStorageSync(DRAFT_KEY)
}

function setLatestResult(result) {
  wx.setStorageSync(RESULT_KEY, result)
}

function getLatestResult() {
  return wx.getStorageSync(RESULT_KEY) || null
}

module.exports = {
  ensureToday,
  available,
  consume,
  rewardShare,
  rewardAd,
  setDraft,
  getDraft,
  clearDraft,
  setLatestResult,
  getLatestResult
}
