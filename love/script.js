/* 星河告白 · 3D 星空文字爱心
   改造自 yu-anka/Love (MIT License, Copyright (c) 2026 yu.anka)
   改动：three.js 改为本地加载；移除 YouTube/Plyr 在线音乐；文字纹理按内容缓存复用；支持 URL 参数自定义文字；适配移动端。 */
(function(){
  'use strict';

  /* ================== 可配置内容 ==================
     默认文案：["新年快乐", "2027", "我喜欢你", "❤"]
     也可用链接参数自定义，例如：
       love/?to=小美&from=阿强&texts=新年快乐,2027,我喜欢你
     服务器 / Cloudflare 自定义：直接改下面的 DEFAULT_TEXTS 即可。 */
  var DEFAULT_TEXTS = ['新年快乐', '2027', '我喜欢你', '❤'];

  var params = new URLSearchParams(location.search);
  function resolveTexts(){
    var raw = params.get('texts');
    if (raw){
      var arr = raw.split(/[,，、|]/).map(function(s){ return s.trim(); }).filter(Boolean);
      if (arr.length) return arr;
    }
    return DEFAULT_TEXTS.slice();
  }
  var texts = resolveTexts();

  var headingEl = document.getElementById('heading');
  var sigEl = document.getElementById('sig');
  var to = params.get('to');
  var from = params.get('from');
  headingEl.textContent = '致 · ' + (to || '特别的你');
  if (from) sigEl.textContent = '—— ' + from;

  /* ================== 基础场景 ================== */
  function webglAvailable(){
    try{
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    }catch(e){ return false; }
  }

  // 无 WebGL 时降级为纯 CSS 漂浮文字，保证页面依旧可用
  function runFallback(){
    document.body.classList.add('no-webgl');
    var tip = document.createElement('div');
    tip.className = 'fb-tip';
    tip.textContent = texts[0] || '新年快乐';
    document.body.appendChild(tip);

    var wrap = document.createElement('div');
    wrap.className = 'fb-words';
    var pool = texts.concat(texts, texts).slice(0, 64);
    for (var i = 0; i < 46; i++){
      var s = document.createElement('span');
      s.textContent = texts[i % texts.length];
      s.style.left = (4 + Math.random() * 92).toFixed(1) + '%';
      s.style.top = (6 + Math.random() * 88).toFixed(1) + '%';
      s.style.fontSize = (14 + Math.random() * 30).toFixed(0) + 'px';
      s.style.setProperty('--dur', (4.5 + Math.random() * 5).toFixed(2) + 's');
      s.style.setProperty('--tw', (1.8 + Math.random() * 3).toFixed(2) + 's');
      s.style.setProperty('--delay', (-Math.random() * 6).toFixed(2) + 's');
      wrap.appendChild(s);
    }
    document.body.appendChild(wrap);
    setupOptionalBgm();
    void pool;
  }

  if (!webglAvailable()){
    runFallback();
    return;
  }

  var width = window.innerWidth;
  var height = window.innerHeight;
  var scene = new THREE.Scene();

  var camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  camera.position.set(0, 0, 0);

  var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  document.getElementById('threejs-canvas').appendChild(renderer.domElement);

  var radius = 25;

  /* ================== 旋转交互 ================== */
  var isDragging = false;
  var isTouching = false;
  var lastX = 0;
  var lastTouchX = 0;

  var currentRotationY = 0.5;
  var rotationVelocityY = 0;
  var friction = 0.95;
  var sensitivity = 0.0015;

  camera.rotation.y = currentRotationY;

  renderer.domElement.addEventListener('wheel', function(event){
    event.preventDefault();
    camera.fov += event.deltaY * 0.05;
    camera.fov = Math.max(30, Math.min(camera.fov, 90));
    camera.updateProjectionMatrix();
  }, { passive: false });

  renderer.domElement.addEventListener('mousedown', function(event){
    isDragging = true;
    lastX = event.clientX;
    rotationVelocityY = 0;
  });
  window.addEventListener('mouseup', function(){ isDragging = false; });
  window.addEventListener('mousemove', function(event){
    if (isDragging){
      var deltaX = event.clientX - lastX;
      lastX = event.clientX;
      rotationVelocityY = deltaX * sensitivity;
    }
  });

  renderer.domElement.addEventListener('touchstart', function(event){
    if (event.touches.length === 1){
      isTouching = true;
      lastTouchX = event.touches[0].clientX;
      rotationVelocityY = 0;
    }
  }, { passive: true });
  window.addEventListener('touchend', function(){ isTouching = false; });
  window.addEventListener('touchmove', function(event){
    if (isTouching && event.touches.length === 1){
      var touchX = event.touches[0].clientX;
      rotationVelocityY = (touchX - lastTouchX) * sensitivity;
      lastTouchX = touchX;
    }
  }, { passive: true });

  window.addEventListener('resize', function(){
    var newWidth = window.innerWidth;
    var newHeight = window.innerHeight;
    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(newWidth, newHeight);
  });

  /* ================== 纹理生成 ================== */
  function loadHeartImage(src){
    return new Promise(function(resolve, reject){
      var img = new Image();
      img.onload = function(){ resolve(img); };
      img.onerror = reject;
      img.src = src;
    });
  }

  var textCache = {};
  function createTextTexture(text){
    if (textCache[text]) return textCache[text];

    var fontStack = "bold %dpx 'Noto Serif SC','PingFang SC','Microsoft YaHei',sans-serif";
    var fontSize = 96;
    var measureCanvas = document.createElement('canvas');
    var mctx = measureCanvas.getContext('2d');
    mctx.font = fontStack.replace('%d', fontSize);
    var textWidth = mctx.measureText(text).width;
    if (textWidth + 200 > 1200){
      fontSize = Math.floor(fontSize * 1000 / textWidth);
      mctx.font = fontStack.replace('%d', fontSize);
      textWidth = mctx.measureText(text).width;
    }

    var canvasWidth = Math.ceil(textWidth + 200);
    var mainCanvas = document.createElement('canvas');
    mainCanvas.width = canvasWidth;
    mainCanvas.height = 384;

    var ctx = mainCanvas.getContext('2d');
    ctx.font = fontStack.replace('%d', fontSize);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#ff69b4';
    ctx.shadowBlur = 46;
    ctx.fillStyle = 'rgba(255,255,255,.86)';
    ctx.fillText(text, mainCanvas.width / 2, mainCanvas.height / 2);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#fff';
    ctx.lineCap = 'round';
    ctx.lineWidth = 2;
    ctx.strokeText(text, mainCanvas.width / 2, mainCanvas.height / 2);

    var result = {
      texture: new THREE.CanvasTexture(mainCanvas),
      aspect: mainCanvas.width / mainCanvas.height
    };
    result.texture.needsUpdate = true;
    textCache[text] = result;
    return result;
  }

  function createHeartTexture(imgElement){
    var canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.shadowColor = '#ff69b4';
    ctx.shadowBlur = 30;
    var w = canvas.width / 2;
    var h = canvas.height / 2;
    ctx.drawImage(imgElement, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    return new THREE.CanvasTexture(canvas);
  }

  /* ================== 星空 ================== */
  var starMeshes = [];
  function createStars(){
    var geo = new THREE.SphereGeometry(0.07, 6, 6);
    var mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (var i = 0; i < 800; i++){
      var mesh = new THREE.Mesh(geo, mat);
      var theta = Math.random() * Math.PI * 2;
      var phi = Math.acos((Math.random() * 2) - 1);
      var dist = 50 + Math.random() * 20;
      mesh.position.x = dist * Math.sin(phi) * Math.cos(theta);
      mesh.position.y = dist * Math.sin(phi) * Math.sin(theta);
      mesh.position.z = dist * Math.cos(phi);
      scene.add(mesh);
      starMeshes.push(mesh);
    }
  }

  /* ================== 环绕下落的文字 ================== */
  var textMeshes = [];
  function createFallingTexts(){
    textMeshes.forEach(function(mesh){ scene.remove(mesh); });
    textMeshes = [];

    var count = 260;
    for (var i = 0; i < count; i++){
      var randomText = texts[Math.floor(Math.random() * texts.length)];
      var tex = createTextTexture(randomText);

      var planeW = 3 * tex.aspect;
      var geo = new THREE.PlaneGeometry(planeW, 3);
      var mat = new THREE.MeshBasicMaterial({
        map: tex.texture,
        transparent: true,
        depthWrite: false,
        depthTest: true,
        color: 0xffffff,
        side: THREE.DoubleSide
      });
      var mesh = new THREE.Mesh(geo, mat);

      var angle = Math.random() * Math.PI * 2;
      var randomRadius = radius + (Math.random() - 0.5) * 6;
      mesh.position.x = Math.cos(angle) * randomRadius;
      mesh.position.y = Math.random() * 50 - 25;
      mesh.position.z = Math.sin(angle) * randomRadius;

      mesh.userData = {
        phase: Math.random() * Math.PI * 2,
        angle: angle
      };
      scene.add(mesh);
      textMeshes.push(mesh);
    }
  }

  /* ================== 下坠的爱心 ================== */
  var heartMeshes = [];
  function createFallingHearts(heartTexture){
    heartMeshes.forEach(function(mesh){ scene.remove(mesh); });
    heartMeshes = [];

    for (var i = 0; i < 60; i++){
      var geo = new THREE.PlaneGeometry(1, 1);
      var mat = new THREE.MeshBasicMaterial({
        map: heartTexture,
        transparent: true,
        depthWrite: false,
        depthTest: true,
        side: THREE.DoubleSide
      });
      var mesh = new THREE.Mesh(geo, mat);

      var angle = Math.random() * Math.PI * 2;
      var randomRadius = (radius - 2) + (Math.random() - 0.5) * 8;
      mesh.position.x = Math.cos(angle) * randomRadius;
      mesh.position.y = Math.random() * 50 - 25;
      mesh.position.z = Math.sin(angle) * randomRadius;

      var scale = 1.0 + Math.random() * 1.5;
      mesh.scale.set(scale, scale, 1);
      mesh.userData = { angle: angle };
      scene.add(mesh);
      heartMeshes.push(mesh);
    }
  }

  /* ================== 流星 ================== */
  var shootingStars = [];
  function spawnShootingStar(){
    if (shootingStars.length >= 4) return;
    var geo = new THREE.SphereGeometry(0.15, 8, 8);
    var mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true });
    var mesh = new THREE.Mesh(geo, mat);

    var angle = Math.random() * Math.PI * 2;
    mesh.position.x = Math.cos(angle) * 40;
    mesh.position.y = Math.random() * 30 + 10;
    mesh.position.z = Math.sin(angle) * 40;

    mesh.userData = {
      vx: (Math.random() - 0.5) * 0.5,
      vy: -0.3 - Math.random() * 0.2,
      vz: (Math.random() - 0.5) * 0.5,
      tail: []
    };
    scene.add(mesh);
    shootingStars.push(mesh);
  }

  /* ================== 动画主循环 ================== */
  var lastFrame = 0;
  function animate(){
    requestAnimationFrame(animate);
    if (document.hidden) return;

    if (!isDragging && !isTouching){
      rotationVelocityY *= friction;
    }
    currentRotationY += rotationVelocityY;
    camera.rotation.y = currentRotationY;
    if (Math.abs(rotationVelocityY) < 0.0001) rotationVelocityY = 0;

    var timeNow = performance.now();

    for (var i = 0; i < textMeshes.length; i++){
      var mesh = textMeshes[i];
      mesh.lookAt(camera.position);
      mesh.position.y -= 0.025 + Math.random() * 0.005;

      if (mesh.position.y < -20){
        mesh.position.y = Math.random() * 15 + 20;
        var newAngle = Math.random() * Math.PI * 2;
        var randomRadius = radius + (Math.random() - 0.5) * 6;
        mesh.position.x = Math.cos(newAngle) * randomRadius;
        mesh.position.z = Math.sin(newAngle) * randomRadius;
      }

      var wave = (Math.sin(timeNow * 0.0005 + mesh.userData.phase) + 1) / 2;
      var r = 255;
      var g = Math.round(255 - (150 * wave));
      var b = Math.round(255 - (75 * wave));
      mesh.material.color.setRGB(r / 255, g / 255, b / 255);
    }

    for (var j = 0; j < heartMeshes.length; j++){
      var hMesh = heartMeshes[j];
      hMesh.lookAt(camera.position);
      hMesh.position.y -= 0.04 + Math.random() * 0.02;
      if (hMesh.position.y < -20){
        hMesh.position.y = Math.random() * 15 + 20;
        var nAngle = Math.random() * Math.PI * 2;
        var nRadius = (radius - 2) + (Math.random() - 0.5) * 8;
        hMesh.position.x = Math.cos(nAngle) * nRadius;
        hMesh.position.z = Math.sin(nAngle) * nRadius;
      }
    }

    for (var s = shootingStars.length - 1; s >= 0; s--){
      var star = shootingStars[s];
      if (star.userData.tail.length > 12) star.userData.tail.shift();
      star.userData.tail.push({ x: star.position.x, y: star.position.y, z: star.position.z });

      star.position.x += star.userData.vx;
      star.position.y += star.userData.vy;
      star.position.z += star.userData.vz;

      for (var t = 0; t < star.userData.tail.length - 1; t++){
        var p1 = star.userData.tail[t];
        var p2 = star.userData.tail[t + 1];
        var geoTail = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(p1.x, p1.y, p1.z),
          new THREE.Vector3(p2.x, p2.y, p2.z)
        ]);
        var matTail = new THREE.LineBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.15 + 0.25 * (t / star.userData.tail.length)
        });
        var line = new THREE.Line(geoTail, matTail);
        scene.add(line);
        (function(l){ setTimeout(function(){ scene.remove(l); }, 40); })(line);
      }
      star.material.opacity = 0.8;

      var distFromCenter = Math.sqrt(star.position.x * star.position.x + star.position.y * star.position.y + star.position.z * star.position.z);
      if (distFromCenter > 70 || star.position.y < -30){
        scene.remove(star);
        shootingStars.splice(s, 1);
      }
    }

    if (Math.random() < 0.012) spawnShootingStar();

    renderer.render(scene, camera);
  }

  /* ================== 可选背景音乐 ==================
     把任意 mp3 命名为 bgm.mp3 放进 love/audio/ 目录即可自动出现音乐按钮。 */
  function setupOptionalBgm(){
    var btn = document.getElementById('toggle-music');
    if (!btn) return;
    var audio = new Audio('audio/bgm.mp3');
    audio.loop = true;
    audio.volume = 0.6;
    var playing = false;
    audio.addEventListener('canplaythrough', function(){ btn.classList.add('ready'); }, { once: true });
    btn.addEventListener('click', function(){
      playing = !playing;
      if (playing) audio.play().catch(function(){});
      else audio.pause();
      btn.classList.toggle('on', playing);
    });
  }

  /* ================== 启动 ================== */
  function start(){
    createStars();
    createFallingTexts();
    requestAnimationFrame(animate);

    loadHeartImage('./src/heart.png').then(function(imgElement){
      var heartTexture = createHeartTexture(imgElement);
      createFallingHearts(heartTexture);
    }).catch(function(err){
      console.warn('heart.png 加载失败', err);
    });
  }

  // 等字体就绪后再绘制文字纹理，避免回退字体
  var started = false;
  function boot(){
    if (started) return;
    started = true;
    start();
  }
  if (document.fonts && document.fonts.ready){
    document.fonts.ready.then(boot);
    setTimeout(boot, 1500); // 兜底
  } else {
    boot();
  }
  setupOptionalBgm();
})();
