/* بيانات تجريبية — بتشتغل بس مع ?demo=1 */
(function (global) {
  function seed() {
    const S = Store.state;
    if (S.children.length) { window.DEMO_UNLOCK = true; return; }
    const id = Store.addChild('ليان', 5);
    S.settings.sessionMinutes = 15;
    S.settings.pin = '1234';
    const set = (skill, station, stars, c, w) => { S.progress[id][skill] = { station, stars, correct: c, wrong: w }; };
    set('letters', 6, 9, 24, 6);
    set('numbers', 3, 4, 12, 3);
    set('colors', 2, 2, 8, 2);
    set('patterns', 1, 1, 4, 1);
    set('memory', 0, 0, 0, 0);
    set('shapes', 0, 0, 0, 0);
    const now = Date.now();
    const days = [0, 1, 2, 3, 5];
    S.log = [];
    days.forEach((d, k) => {
      const at = now - d * 864e5;
      const dk = Store.dayKey(new Date(at));
      S.usage[id] = S.usage[id] || {};
      S.usage[id][dk] = [0, 0, 0, 0, 0][k] * 0 + (k === 0 ? 235 : 600 + k * 90);
      const n = 2 + (k % 2);
      for (let i = 0; i < n; i++) {
        S.log.push({ d: dk, childId: id, skill: ['letters', 'numbers', 'colors', 'patterns'][i % 4], sec: 40, stars: 2 + (i % 2), correct: 4, wrong: 1, at: at - i * 6e5 });
      }
    });
    Store.save();
    window.DEMO_UNLOCK = true;
  }
  global.Demo = { seed };
})(window);
