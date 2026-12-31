/* 霓虹跨年倒计时逻辑 —— 改造自 ryanchen-dev/Happy-New-Year-Countdown (MIT)
   改动：目标时间动态取「下一个 1 月 1 日」；支持中文标签；移动端触控放烟花；音效手动开关。 */
(function(){
  'use strict';

  /* ============ 下一个新年 ============ */
  function nextNewYear(){
    var now = new Date();
    var y = now.getFullYear();
    var target = new Date(y, 0, 1, 0, 0, 0);           // 今年 1 月 1 日
    if (now.getTime() >= target.getTime()) {
      target = new Date(y + 1, 0, 1, 0, 0, 0);         // 已过则取明年 1 月 1 日
    }
    return target;
  }
  var countDownDate = nextNewYear().getTime();

  var timerEl = document.getElementById('timer');
  var labelEl = document.getElementById('label');
  var labelYear = document.getElementById('labelYear');
  if (labelYear) labelYear.textContent = new Date(countDownDate).getFullYear();

  function pad(n){ return n < 10 ? '0' + n : '' + n; }

  function tick(){
    var distance = countDownDate - Date.now();
    if (distance <= 0) {
      clearInterval(x);
      timerEl.classList.add('done');
      timerEl.textContent = 'HAPPY ' + new Date(countDownDate).getFullYear() + '!';
      if (labelEl) labelEl.style.opacity = '0';
      return;
    }
    var days = Math.floor(distance / 86400000);
    var hours = Math.floor(distance % 86400000 / 3600000);
    var minutes = Math.floor(distance % 3600000 / 60000);
    var seconds = Math.floor(distance % 60000 / 1000);
    timerEl.textContent = days + 'd ' + pad(hours) + 'h ' + pad(minutes) + 'm ' + pad(seconds) + 's';
  }
  tick();
  var x = setInterval(tick, 1000);

  /* ============ 触控 / 点击手动放烟花 ============ */
  // fireworks.js 中的 mouseX / mouseY / isMouseDown 是全局顶层变量
  function press(x, y){
    try{
      if (typeof isMouseDown === 'undefined' || typeof mouseX === 'undefined') return;
      mouseX = x;
      mouseY = y;
      isMouseDown = true;
      clearTimeout(press._t);
      press._t = setTimeout(function(){
        try{ isMouseDown = false; }catch(e){}
      }, 260);
    }catch(e){}
  }
  window.addEventListener('pointerdown', function(e){
    if (e.target && e.target.closest && e.target.closest('a,button')) return;
    press(e.clientX, e.clientY);
  });

  /* ============ 窗口尺寸变化时同步画布 ============ */
  window.addEventListener('resize', function(){
    try{
      if (typeof canvas !== 'undefined') {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    }catch(e){}
  });

  /* ============ 音效开关（浏览器禁止自动播放，改由点击触发） ============ */
  var audio = document.getElementById('bgAudio');
  var soundBtn = document.getElementById('soundBtn');
  if (audio) audio.volume = 0.35;
  var playing = false;
  if (soundBtn && audio) {
    soundBtn.addEventListener('click', function(){
      playing = !playing;
      if (playing) {
        audio.play().catch(function(){});
      } else {
        audio.pause();
      }
      soundBtn.classList.toggle('on', playing);
    });
  }
})();
