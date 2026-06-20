const targetTime = new Date('2026-06-20T12:00:00+08:00').getTime() + 100;

console.log('刷新腳本已啟動，目標時間：2026/06/20 12:00:00.100 台灣時間（含100ms延遲）');

const refreshInterval = setInterval(() => {
  const now = Date.now();
  if (now >= targetTime) {
    clearInterval(refreshInterval);
    location.reload();
  }
}, 20);