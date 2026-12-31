class Star {
  constructor(width, height) {
    this.baseX = Math.random() * width;
    this.baseY = Math.random() * height;
    this.x = this.baseX;
    this.y = this.baseY;
    this.vx = 0;
    this.vy = 0;

    this.size = 0.7 + Math.random() * 2.1;
    this.halo = 7 + Math.random() * 16;
    this.baseOpacity = 0.28 + Math.random() * 0.62;
    this.twinkleOffset = Math.random() * Math.PI * 2;
    this.twinkleSpeed = 0.0012 + Math.random() * 0.0024;
    this.flickerAmplitude = 0.12 + Math.random() * 0.18;

    this.floatPhaseX = Math.random() * Math.PI * 2;
    this.floatPhaseY = Math.random() * Math.PI * 2;
    this.floatSpeedX = 0.00035 + Math.random() * 0.0006;
    this.floatSpeedY = 0.00045 + Math.random() * 0.0007;
    this.floatRadiusX = 6 + Math.random() * 20;
    this.floatRadiusY = 5 + Math.random() * 15;
    this.wanderOffset = Math.random() * Math.PI * 2;
    this.wanderSpeed = 0.0007 + Math.random() * 0.0012;
    this.wanderRadius = 0.35 + Math.random() * 1.1;

    this.heartSlot = -1;
    this.activeMix = 0;
    this.currentOpacity = this.baseOpacity;
    this.renderSize = this.size;
    this.renderHalo = this.halo;
  }

  updateBasePosition(width, height) {
    this.baseX = Math.min(width, this.baseX);
    this.baseY = Math.min(height, this.baseY);
    this.x = Math.min(width, this.x);
    this.y = Math.min(height, this.y);
  }
}

function createStarfield(canvas, container) {
  const ctx = canvas.getContext("2d");
  const stars = [];
  const petals = [];

  const STAR_COUNT = 320;
  const HEART_SLOT_COUNT = 120;
  const ACTIVATION_RADIUS = 250;
  const GRAVITY_RADIUS = 520;
  const HEARTBEAT_DURATION = 1600;
  const HEARTBEAT_SPEED = (Math.PI * 2) / HEARTBEAT_DURATION;
  const HEARTBEAT_AMPLITUDE = 0.075;
  const HEART_BASE_SCALE = 3.9;
  const HEART_SCALE_MULTIPLIER = 4;
  const FLOAT_STRENGTH = 0.42;
  const ATTRACTION_STRENGTH = 0.042;
  const EASING_FREE = 0.072;
  const EASING_HEART = 0.022;
  const VELOCITY_DAMPING = 0.88;
  const HEART_BLEND_STEP = 0.09;
  const PETALS_PER_CLICK = 72;
  const SNOWFLAKE_COUNT = 42;
  const RAINDROP_COUNT = 26;
  const MAX_METEORS = 4;
  const METEOR_SPAWN_MIN = 1200;
  const METEOR_SPAWN_MAX = 2600;

  const heartX = new Float32Array(HEART_SLOT_COUNT);
  const heartY = new Float32Array(HEART_SLOT_COUNT);
  const candidateIndices = new Int16Array(STAR_COUNT);
  const candidateDistances = new Float32Array(STAR_COUNT);
  const snowflakes = [];
  const raindrops = [];
  const meteors = [];

  let rafId = 0;
  let width = 0;
  let height = 0;
  let lastTime = 0;
  let nextMeteorAt = 0;
  let pointer = {
    active: false,
    x: 0,
    y: 0,
  };

  buildHeartSlots();

  function buildHeartSlots() {
    for (let i = 0; i < HEART_SLOT_COUNT; i += 1) {
      const t = (i / HEART_SLOT_COUNT) * Math.PI * 2;
      heartX[i] = 16 * Math.pow(Math.sin(t), 3);
      heartY[i] = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
    }
  }

  function easeOutCubic(value) {
    const t = Math.max(0, Math.min(1, value));
    return 1 - Math.pow(1 - t, 3);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function randomRange(min, max) {
    return min + Math.random() * (max - min);
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (stars.length === 0) {
      for (let i = 0; i < STAR_COUNT; i += 1) {
        stars.push(new Star(width, height));
      }
      initSnowflakes();
      initRaindrops();
      nextMeteorAt = randomRange(METEOR_SPAWN_MIN, METEOR_SPAWN_MAX);
      return;
    }

    for (let i = 0; i < stars.length; i += 1) {
      stars[i].updateBasePosition(width, height);
    }

    for (let i = 0; i < snowflakes.length; i += 1) {
      snowflakes[i].x = clamp(snowflakes[i].x, 0, width);
      snowflakes[i].y = clamp(snowflakes[i].y, 0, height);
    }

    for (let i = 0; i < raindrops.length; i += 1) {
      raindrops[i].x = clamp(raindrops[i].x, 0, width);
      raindrops[i].y = clamp(raindrops[i].y, 0, height);
    }
  }

  function assignHeartSlots() {
    for (let i = 0; i < stars.length; i += 1) {
      stars[i].heartSlot = -1;
    }

    if (!pointer.active) {
      return;
    }

    let candidateCount = 0;
    for (let i = 0; i < stars.length; i += 1) {
      const star = stars[i];
      const dx = star.baseX - pointer.x;
      const dy = star.baseY - pointer.y;
      const distance = Math.hypot(dx, dy);

      if (distance < ACTIVATION_RADIUS) {
        candidateIndices[candidateCount] = i;
        candidateDistances[candidateCount] = distance;
        candidateCount += 1;
      }
    }

    for (let i = 1; i < candidateCount; i += 1) {
      const indexValue = candidateIndices[i];
      const distanceValue = candidateDistances[i];
      let j = i - 1;

      while (j >= 0 && candidateDistances[j] > distanceValue) {
        candidateIndices[j + 1] = candidateIndices[j];
        candidateDistances[j + 1] = candidateDistances[j];
        j -= 1;
      }

      candidateIndices[j + 1] = indexValue;
      candidateDistances[j + 1] = distanceValue;
    }

    const activeCount = Math.min(candidateCount, HEART_SLOT_COUNT);
    if (activeCount === 0) {
      return;
    }

    for (let i = 0; i < activeCount; i += 1) {
      const starIndex = candidateIndices[i];
      const slot = Math.min(
        HEART_SLOT_COUNT - 1,
        Math.floor((i * HEART_SLOT_COUNT) / activeCount)
      );
      stars[starIndex].heartSlot = slot;
    }
  }

  function createPetal(x, y) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4.8 + Math.random() * 8.6;
    const size = 9 + Math.random() * 12;
    const style = Math.random() > 0.5 ? "red" : "white";

    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (1.6 + Math.random() * 3.1),
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.34,
      size,
      age: 0,
      life: 1450 + Math.random() * 900,
      style,
      drift: (Math.random() - 0.5) * 0.34,
    };
  }

  function createSnowflake(initialY) {
    return {
      x: Math.random() * width,
      y: initialY,
      size: Math.random() > 0.45 ? 2 : 3,
      speed: 0.45 + Math.random() * 0.65,
      swingSpeed: 0.0016 + Math.random() * 0.0022,
      swingAmount: 0.45 + Math.random() * 1.25,
      offset: Math.random() * Math.PI * 2,
      opacity: 0.18 + Math.random() * 0.28,
    };
  }

  function initSnowflakes() {
    snowflakes.length = 0;
    for (let i = 0; i < SNOWFLAKE_COUNT; i += 1) {
      snowflakes.push(createSnowflake(Math.random() * height));
    }
  }

  function createRaindrop(initialY) {
    return {
      x: Math.random() * width,
      y: initialY,
      length: 5 + Math.random() * 7,
      speed: 1.8 + Math.random() * 2.3,
      drift: -0.12 - Math.random() * 0.24,
      opacity: 0.08 + Math.random() * 0.13,
    };
  }

  function initRaindrops() {
    raindrops.length = 0;
    for (let i = 0; i < RAINDROP_COUNT; i += 1) {
      raindrops.push(createRaindrop(Math.random() * height));
    }
  }

  function spawnMeteor(time) {
    if (meteors.length >= MAX_METEORS) {
      return;
    }

    const fromRight = Math.random() > 0.35;
    meteors.push({
      x: fromRight ? width + 48 : Math.random() * width * 0.8,
      y: -28 - Math.random() * 56,
      vx: fromRight ? -(8.8 + Math.random() * 4.8) : 6.8 + Math.random() * 3.8,
      vy: 4.4 + Math.random() * 3.2,
      length: 120 + Math.random() * 64,
      life: 980 + Math.random() * 520,
      age: 0,
      opacity: 0.68 + Math.random() * 0.24,
      bornAt: time,
    });
  }

  function getHeartbeatScale(time) {
    const phase = time * HEARTBEAT_SPEED;
    const pulse = Math.sin(phase - Math.PI / 2) * 0.5 + 0.5;
    const smoothedPulse = easeOutCubic(pulse);
    const gentleWave = smoothedPulse * 0.72 + pulse * 0.28;
    return HEART_BASE_SCALE * HEART_SCALE_MULTIPLIER * (1 + gentleWave * HEARTBEAT_AMPLITUDE);
  }

  function updateStar(star, time) {
    const floatX = Math.sin(time * star.floatSpeedX + star.floatPhaseX) * star.floatRadiusX;
    const floatY = Math.cos(time * star.floatSpeedY + star.floatPhaseY) * star.floatRadiusY;
    const wanderX = Math.sin(time * star.wanderSpeed + star.wanderOffset) * star.wanderRadius;
    const wanderY = Math.cos(time * (star.wanderSpeed * 0.9) + star.wanderOffset) * star.wanderRadius * 0.8;

    let targetX = star.baseX + floatX * FLOAT_STRENGTH + wanderX;
    let targetY = star.baseY + floatY * FLOAT_STRENGTH + wanderY;
    let easing = EASING_FREE;
    let heartStrength = 0;

    if (pointer.active) {
      const dx = pointer.x - star.baseX;
      const dy = pointer.y - star.baseY;
      const distance = Math.hypot(dx, dy) || 1;

      if (star.heartSlot >= 0) {
        const heartbeatScale = getHeartbeatScale(time);
        const slot = star.heartSlot;
        targetX = clamp(pointer.x + heartX[slot] * heartbeatScale, 26, width - 26);
        targetY = clamp(pointer.y + heartY[slot] * heartbeatScale, 26, height - 26);
        easing = EASING_HEART;
        heartStrength = 1;
      } else if (distance < GRAVITY_RADIUS) {
        const attraction = 1 - distance / GRAVITY_RADIUS;
        targetX += dx * attraction * 1.05;
        targetY += dy * attraction * 1.05;
        star.vx += dx * ATTRACTION_STRENGTH * attraction;
        star.vy += dy * ATTRACTION_STRENGTH * attraction;
      }
    }

    star.activeMix += (heartStrength - star.activeMix) * HEART_BLEND_STEP;
    const easedMix = easeOutCubic(star.activeMix);
    const mixEasing = easing + (EASING_HEART - easing) * easedMix * 0.2;

    star.vx += (targetX - star.x) * mixEasing;
    star.vy += (targetY - star.y) * mixEasing;
    star.vx *= VELOCITY_DAMPING;
    star.vy *= VELOCITY_DAMPING;
    star.x += star.vx;
    star.y += star.vy;

    const flicker = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * star.flickerAmplitude;
    const heartBrightness = 0.22 * easedMix;
    star.currentOpacity = Math.max(0.08, Math.min(1, star.baseOpacity + flicker + heartBrightness));
    star.renderSize = star.size * (1 + easedMix * 0.32);
    star.renderHalo = star.halo * (1 + easedMix * 0.55);
  }

  function updateSnowflakes(time) {
    for (let i = 0; i < snowflakes.length; i += 1) {
      const snow = snowflakes[i];
      snow.y += snow.speed;
      snow.x += Math.sin(time * snow.swingSpeed + snow.offset) * snow.swingAmount;

      if (snow.y > height + 6) {
        const replacement = createSnowflake(-6 - Math.random() * 28);
        snow.x = replacement.x;
        snow.y = replacement.y;
        snow.size = replacement.size;
        snow.speed = replacement.speed;
        snow.swingSpeed = replacement.swingSpeed;
        snow.swingAmount = replacement.swingAmount;
        snow.offset = replacement.offset;
        snow.opacity = replacement.opacity;
      }

      if (snow.x < -8) {
        snow.x = width + 8;
      } else if (snow.x > width + 8) {
        snow.x = -8;
      }
    }
  }

  function drawSnowflakes() {
    for (let i = 0; i < snowflakes.length; i += 1) {
      const snow = snowflakes[i];
      ctx.fillStyle = `rgba(244, 246, 255, ${snow.opacity})`;
      ctx.fillRect(Math.round(snow.x), Math.round(snow.y), snow.size, snow.size);
      ctx.fillRect(Math.round(snow.x) - 1, Math.round(snow.y), snow.size + 2, 1);
      ctx.fillRect(Math.round(snow.x), Math.round(snow.y) - 1, 1, snow.size + 2);
    }
  }

  function updateRaindrops() {
    for (let i = 0; i < raindrops.length; i += 1) {
      const drop = raindrops[i];
      drop.x += drop.drift;
      drop.y += drop.speed;

      if (drop.y > height + 12 || drop.x < -12) {
        const replacement = createRaindrop(-12 - Math.random() * 36);
        drop.x = Math.random() * width;
        drop.y = replacement.y;
        drop.length = replacement.length;
        drop.speed = replacement.speed;
        drop.drift = replacement.drift;
        drop.opacity = replacement.opacity;
      }
    }
  }

  function drawRaindrops() {
    for (let i = 0; i < raindrops.length; i += 1) {
      const drop = raindrops[i];
      ctx.beginPath();
      ctx.strokeStyle = `rgba(188, 212, 255, ${drop.opacity})`;
      ctx.lineWidth = 1;
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x + drop.drift * 2.4, drop.y + drop.length);
      ctx.stroke();
    }
  }

  function updateMeteors(time, delta) {
    if (time >= nextMeteorAt) {
      spawnMeteor(time);
      nextMeteorAt = time + randomRange(METEOR_SPAWN_MIN, METEOR_SPAWN_MAX);
    }

    for (let i = meteors.length - 1; i >= 0; i -= 1) {
      const meteor = meteors[i];
      meteor.age += delta;
      meteor.x += meteor.vx;
      meteor.y += meteor.vy;

      if (
        meteor.age >= meteor.life ||
        meteor.x < -meteor.length - 40 ||
        meteor.x > width + meteor.length + 40 ||
        meteor.y > height + meteor.length + 40
      ) {
        meteors.splice(i, 1);
      }
    }
  }

  function drawMeteors() {
    for (let i = 0; i < meteors.length; i += 1) {
      const meteor = meteors[i];
      const fade = 1 - meteor.age / meteor.life;
      const trailScale = meteor.length / Math.max(1, Math.hypot(meteor.vx, meteor.vy));
      const trailX = meteor.x - meteor.vx * trailScale;
      const trailY = meteor.y - meteor.vy * trailScale;
      const glow = ctx.createRadialGradient(meteor.x, meteor.y, 0, meteor.x, meteor.y, 20);
      glow.addColorStop(0, `rgba(255, 250, 236, ${meteor.opacity * 0.48 * fade})`);
      glow.addColorStop(0.45, `rgba(255, 225, 188, ${meteor.opacity * 0.18 * fade})`);
      glow.addColorStop(1, "rgba(255, 225, 188, 0)");

      ctx.beginPath();
      ctx.fillStyle = glow;
      ctx.arc(meteor.x, meteor.y, 20, 0, Math.PI * 2);
      ctx.fill();

      const gradient = ctx.createLinearGradient(meteor.x, meteor.y, trailX, trailY);
      gradient.addColorStop(0, `rgba(255, 252, 242, ${meteor.opacity * fade})`);
      gradient.addColorStop(0.2, `rgba(255, 241, 214, ${meteor.opacity * 0.84 * fade})`);
      gradient.addColorStop(0.55, `rgba(255, 206, 162, ${meteor.opacity * 0.48 * fade})`);
      gradient.addColorStop(1, "rgba(255, 206, 154, 0)");

      ctx.beginPath();
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2.4;
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(trailX, trailY);
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = `rgba(255, 247, 226, ${meteor.opacity * 0.16 * fade})`;
      ctx.lineWidth = 5.2;
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(trailX, trailY);
      ctx.stroke();

      ctx.fillStyle = `rgba(255, 255, 248, ${Math.min(1, meteor.opacity * 1.35 * fade)})`;
      ctx.fillRect(Math.round(meteor.x) - 1, Math.round(meteor.y) - 1, 4, 4);
    }
  }

  function drawStar(star) {
    const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.renderHalo);
    gradient.addColorStop(0, `rgba(255, 248, 230, ${star.currentOpacity})`);
    gradient.addColorStop(0.28, `rgba(255, 223, 165, ${star.currentOpacity * 0.68})`);
    gradient.addColorStop(1, "rgba(255, 180, 110, 0)");

    ctx.beginPath();
    ctx.fillStyle = gradient;
    ctx.arc(star.x, star.y, star.renderHalo, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.fillStyle = `rgba(255, 248, 240, ${Math.min(1, star.currentOpacity + 0.16)})`;
    ctx.arc(star.x, star.y, star.renderSize, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.strokeStyle = `rgba(255, 224, 183, ${star.currentOpacity * 0.78})`;
    ctx.lineWidth = 0.7;
    ctx.moveTo(star.x - star.renderSize * 2.4, star.y);
    ctx.lineTo(star.x + star.renderSize * 2.4, star.y);
    ctx.moveTo(star.x, star.y - star.renderSize * 2.4);
    ctx.lineTo(star.x, star.y + star.renderSize * 2.4);
    ctx.stroke();
  }

  function drawPetal(petal) {
    const lifeRatio = 1 - petal.age / petal.life;
    const alpha = Math.max(0, lifeRatio);
    const accent = petal.style === "red" ? "rgba(169, 8, 32, " : "rgba(214, 214, 214, ";
    const fillA = petal.style === "red" ? `rgba(255, 84, 116, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
    const fillB = petal.style === "red" ? `rgba(181, 0, 32, ${alpha * 0.92})` : `rgba(255, 224, 232, ${alpha * 0.95})`;

    ctx.save();
    ctx.translate(petal.x, petal.y);
    ctx.rotate(petal.rotation);
    ctx.scale(1, 0.88);

    const gradient = ctx.createLinearGradient(0, -petal.size, 0, petal.size);
    gradient.addColorStop(0, fillA);
    gradient.addColorStop(1, fillB);

    ctx.beginPath();
    ctx.moveTo(0, petal.size * 0.7);
    ctx.bezierCurveTo(-petal.size * 1.2, petal.size * 0.15, -petal.size * 1.08, -petal.size * 0.92, 0, -petal.size * 0.34);
    ctx.bezierCurveTo(petal.size * 1.08, -petal.size * 0.92, petal.size * 1.2, petal.size * 0.15, 0, petal.size * 0.7);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, petal.size * 0.1);
    ctx.bezierCurveTo(-petal.size * 0.42, -petal.size * 0.22, -petal.size * 0.36, -petal.size * 0.72, 0, -petal.size * 0.2);
    ctx.bezierCurveTo(petal.size * 0.36, -petal.size * 0.72, petal.size * 0.42, -petal.size * 0.22, 0, petal.size * 0.1);
    ctx.closePath();
    ctx.fillStyle = `${accent}${alpha * 0.35})`;
    ctx.fill();

    ctx.restore();
  }

  function updatePetals(delta) {
    for (let i = petals.length - 1; i >= 0; i -= 1) {
      const petal = petals[i];
      petal.age += delta;

      if (petal.age >= petal.life) {
        petals.splice(i, 1);
        continue;
      }

      petal.vx *= 0.995;
      petal.vy += 0.04;
      petal.x += petal.vx + Math.sin(petal.age * 0.022) * petal.drift * 18;
      petal.y += petal.vy + Math.cos(petal.age * 0.014) * petal.drift * 7;
      petal.rotation += petal.rotationSpeed;
      drawPetal(petal);
    }
  }

  function render(time) {
    const delta = lastTime ? time - lastTime : 16;
    lastTime = time;
    ctx.clearRect(0, 0, width, height);

    const nebula = ctx.createRadialGradient(width * 0.5, height * 0.35, 20, width * 0.5, height * 0.35, width * 0.4);
    nebula.addColorStop(0, "rgba(255, 189, 123, 0.18)");
    nebula.addColorStop(0.4, "rgba(172, 130, 255, 0.11)");
    nebula.addColorStop(1, "rgba(255, 139, 166, 0)");
    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, width, height);

    assignHeartSlots();
    updateSnowflakes(time);
    updateRaindrops();
    updateMeteors(time, delta);

    for (let i = 0; i < stars.length; i += 1) {
      updateStar(stars[i], time);
    }

    for (let i = 0; i < stars.length; i += 1) {
      if (stars[i].activeMix < 0.45) {
        drawStar(stars[i]);
      }
    }

    drawSnowflakes();
    drawRaindrops();

    for (let i = 0; i < stars.length; i += 1) {
      if (stars[i].activeMix >= 0.45) {
        drawStar(stars[i]);
      }
    }

    drawMeteors();
    updatePetals(delta);
    rafId = window.requestAnimationFrame(render);
  }

  function updatePointerPosition(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
  }

  function onMove(event) {
    updatePointerPosition(event);
  }

  function onEnter(event) {
    pointer.active = true;
    updatePointerPosition(event);
  }

  function onLeave() {
    pointer.active = false;
  }

  function onClick(event) {
    updatePointerPosition(event);

    for (let i = 0; i < PETALS_PER_CLICK; i += 1) {
      petals.push(createPetal(pointer.x, pointer.y));
    }
  }

  resize();
  rafId = window.requestAnimationFrame(render);

  function onTouchStart(event) {
    const touch = event.touches && event.touches[0];
    if (!touch) return;
    pointer.active = true;
    updatePointerPosition(touch);
  }

  function onTouchMove(event) {
    const touch = event.touches && event.touches[0];
    if (!touch) return;
    pointer.active = true;
    updatePointerPosition(touch);
    if (event.cancelable) event.preventDefault();
  }

  function onTouchEnd() {
    for (let i = 0; i < PETALS_PER_CLICK; i += 1) {
      petals.push(createPetal(pointer.x, pointer.y));
    }
  }

  container.addEventListener("touchstart", onTouchStart, { passive: true });
  container.addEventListener("touchmove", onTouchMove, { passive: false });
  container.addEventListener("touchend", onTouchEnd, { passive: true });
  container.addEventListener("mousemove", onMove);
  container.addEventListener("mouseenter", onEnter);
  container.addEventListener("mouseleave", onLeave);
  container.addEventListener("click", onClick);
  window.addEventListener("resize", resize);

  return {
    destroy() {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseenter", onEnter);
      container.removeEventListener("mouseleave", onLeave);
      container.removeEventListener("click", onClick);
      window.removeEventListener("resize", resize);
    },
  };
}

window.StarryHome = window.StarryHome || {};
window.StarryHome.createStarfield = createStarfield;
