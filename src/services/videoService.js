const KEY = 'motionai-history'

export const videoService = {
  enhance: (prompt) => `${prompt.trim()}, detailed scene, smooth camera movement, soft lighting`,

  // Demo record only. A real API would also return `url`.
  createDemo: (settings) => ({
    ...settings,
    id: Date.now(),
    date: new Date().toLocaleDateString(),
    status: 'Simulated',
    saved: false,
    url: null,
  }),

  load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || []
    } catch {
      return []
    }
  },

  store(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list))
    } catch {
      // History lasts for this visit only if storage is blocked.
    }
  },
}