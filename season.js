// Оформление для первого посещения. Личный выбор имеет приоритет.
window.NEW_YEAR = true;
const seasonKey = 'interer.winter.v1'
try {
  const saved = localStorage.getItem(seasonKey)
  if (saved === 'true' || saved === 'false') window.NEW_YEAR = saved === 'true'
} catch { /* Переключатель работает и без хранилища. */ }
