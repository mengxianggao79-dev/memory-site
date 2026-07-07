/* ============================================================
   🌸 我们的故事 - 粉色翻页版 交互逻辑
   ============================================================ */

// ==========================================
// ⚙️ 配置区
// ==========================================
const CONFIG = {
  password: "20150901",
  hint: "提示：我们第一次见面的那一天（YYYYMMDD）",
  startDate: "2015-09-01",
  tryAutoplay: true,
  siteTitle: "我们的故事",
  siteSubtitle: "致 我最好的朋友",
  siteDate: "EST. 2015",
  siteDesc: "有些回忆，值得被好好珍藏",
};

// ==========================================
// 🎬 开场动画
// ==========================================
function initIntro() {
  const intro = document.getElementById("intro");

  // 确保视频开始播放
  const introVideo = document.getElementById("intro-video");
  if (introVideo) {
    introVideo.play().catch(() => {});
  }

  // 总时长 3.5 秒后淡出开场动画，显示密码页
  setTimeout(() => {
    intro.classList.add("fade-out");
    // 显示密码页
    const lockScreen = document.getElementById("lock-screen");
    if (lockScreen) lockScreen.classList.remove("hidden");
    // 创建泡泡动画（在密码页显示时）
    setTimeout(createParticles, 100);
    // 暂停视频
    if (introVideo) introVideo.pause();
    // 动画结束后隐藏 intro
    setTimeout(() => {
      intro.style.display = "none";
    }, 800);
  }, 3500);
}

// 页面加载完成后启动开场动画
window.addEventListener("DOMContentLoaded", initIntro);

// ==========================================
// 🔒 密码验证
// ==========================================
const lockScreen = document.getElementById("lock-screen");
const passwordInput = document.getElementById("password-input");
const unlockBtn = document.getElementById("unlock-btn");
const lockError = document.getElementById("lock-error");
const lockHint = document.getElementById("lock-hint");
const mainContent = document.getElementById("main-content");

if (lockHint && CONFIG.hint) {
  lockHint.textContent = CONFIG.hint;
}

function checkPassword() {
  const input = passwordInput.value.trim();
  if (input === CONFIG.password) {
    unlockSuccess();
  } else {
    passwordInput.classList.add("shake");
    lockError.textContent = "密码不对哦，再想想～";
    lockError.classList.add("show");
    setTimeout(() => passwordInput.classList.remove("shake"), 500);
    setTimeout(() => lockError.classList.remove("show"), 2500);
  }
}

function unlockSuccess() {
  lockScreen.classList.add("fade-out");
  mainContent.classList.remove("hidden");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      mainContent.classList.add("visible");
    });
  });
  // 播放音乐
  if (CONFIG.tryAutoplay) {
    tryPlayMusic();
  } else {
    showMusicToast();
  }
  // 进入第一页
  setTimeout(() => goToPage(0), 200);
  // 天数计数
  setTimeout(updateDaysCounter, 600);
  // 收集画廊图片
  setTimeout(collectGalleryImages, 800);
}

passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkPassword();
});
unlockBtn.addEventListener("click", checkPassword);

// ==========================================
// 📖 翻页逻辑
// ==========================================
const pages = document.querySelectorAll(".page");
const totalPages = pages.length;
let currentPage = -1; // 初始为 -1，这样 goToPage(0) 才能正确触发

const navPrev = document.getElementById("nav-prev");
const navNext = document.getElementById("nav-next");

function updateNav() {
  navPrev.disabled = currentPage === 0;
  navNext.disabled = currentPage === totalPages - 1;
}

function goToPage(index) {
  if (index < 0 || index >= totalPages || index === currentPage) return;

  const direction = index > currentPage ? "next" : "prev";
  const currentEl = currentPage >= 0 ? pages[currentPage] : null;
  const nextEl = pages[index];

  // 当前页退出（首次进入时 currentEl 为 null，跳过）
  if (currentEl) {
    currentEl.classList.remove("active");
    currentEl.classList.add(direction === "next" ? "exit-left" : "exit-right");
  }

  // 下一页进入
  // 先重置退出状态
  nextEl.classList.remove("exit-left", "exit-right");
  // 强制 reflow
  void nextEl.offsetWidth;
  nextEl.classList.add("active");

  currentPage = index;
  updateNav();

  // 清除退出 class
  if (currentEl) {
    setTimeout(() => {
      currentEl.classList.remove("exit-left", "exit-right");
    }, 500);
  }

  // 第 3 页（索引 2）：照片墙 3D 轮播
  if (index === 2) {
    setTimeout(initPhotoCarousel, 200);
  } else {
    if (photoCarousel) photoCarousel.stop();
  }

  // 第 4 页（索引 3）：视频集 3D 轮播
  if (index === 3) {
    setTimeout(initVideoCarousel, 200);
  } else {
    if (videoCarousel) videoCarousel.stop();
  }

  // 第 5 页（索引 4）：信件页 — 重置信封状态
  if (index === 4) {
    const env = document.getElementById("envelope");
    const paper = document.getElementById("letter-paper");
    if (env) env.classList.remove("opened");
    if (paper) paper.classList.remove("opened");
  }
}

function nextPage() { goToPage(currentPage + 1); }
function prevPage() { goToPage(currentPage - 1); }

navPrev.addEventListener("click", prevPage);
navNext.addEventListener("click", nextPage);

// 键盘翻页
document.addEventListener("keydown", (e) => {
  // Lightbox 打开时交给 Lightbox 处理
  if (!lightbox.classList.contains("hidden")) return;
  if (e.key === "ArrowRight" || e.key === " ") nextPage();
  if (e.key === "ArrowLeft") prevPage();
});

// 触摸滑动翻页
let pageTouchStartX = 0;
let pageTouchEndX = 0;

mainContent.addEventListener("touchstart", (e) => {
  pageTouchStartX = e.changedTouches[0].screenX;
}, { passive: true });

mainContent.addEventListener("touchend", (e) => {
  pageTouchEndX = e.changedTouches[0].screenX;
  const diff = pageTouchStartX - pageTouchEndX;
  if (Math.abs(diff) > 60) {
    if (diff > 0) nextPage();
    else prevPage();
  }
}, { passive: true });

// ==========================================
// 🎵 背景音乐
// ==========================================
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("music-btn");
const musicIcon = document.getElementById("music-icon");
const musicToast = document.getElementById("music-toast");
const musicToastBtn = document.getElementById("music-toast-btn");
let isMusicPlaying = false;

function tryPlayMusic() {
  bgm.volume = 0;
  const playPromise = bgm.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        fadeVolume(0, 0.5, 2000);
        onMusicStart();
      })
      .catch(() => showMusicToast());
  }
}

function showMusicToast() {
  setTimeout(() => {
    if (!isMusicPlaying) musicToast.classList.remove("hidden");
  }, 1500);
}

function startMusic() {
  const savedTime = localStorage.getItem("memory_bgm_time");
  if (savedTime) bgm.currentTime = parseFloat(savedTime);
  bgm.volume = 0;
  bgm.play()
    .then(() => {
      fadeVolume(0, 0.5, 1500);
      onMusicStart();
    })
    .catch(() => {
      lockHint.textContent = "⚠️ 浏览器阻止了自动播放，请点击音乐按钮";
    });
}

function onMusicStart() {
  isMusicPlaying = true;
  musicBtn.classList.remove("hidden");
  musicBtn.classList.add("playing");
  musicToast.classList.add("hidden");
  musicIcon.textContent = "🎵";
}

function fadeVolume(from, to, duration) {
  const steps = 30;
  const stepTime = duration / steps;
  const delta = (to - from) / steps;
  let current = from;
  let i = 0;
  const interval = setInterval(() => {
    i++;
    current += delta;
    bgm.volume = Math.max(0, Math.min(1, current));
    if (i >= steps) { bgm.volume = to; clearInterval(interval); }
  }, stepTime);
}

function toggleMusic() {
  if (isMusicPlaying) {
    fadeVolume(0.5, 0, 500);
    setTimeout(() => bgm.pause(), 500);
    isMusicPlaying = false;
    musicBtn.classList.remove("playing");
    musicIcon.textContent = "🔇";
  } else {
    startMusic();
  }
}

musicBtn.addEventListener("click", toggleMusic);
musicToastBtn.addEventListener("click", () => {
  startMusic();
  musicToast.classList.add("hidden");
});

setInterval(() => {
  if (isMusicPlaying) {
    localStorage.setItem("memory_bgm_time", bgm.currentTime.toString());
  }
}, 5000);

// ==========================================
// 🎈 粒子效果
// ==========================================
function createParticles() {
  // 密码页 — 泡泡上升动画
  const lockBubbles = document.getElementById("lock-bubbles");
  if (lockBubbles) {
    for (let i = 0; i < 12; i++) {
      const bubble = document.createElement("div");
      bubble.className = "lock-bubble";
      const size = 20 + Math.random() * 40;
      bubble.style.width = size + "px";
      bubble.style.height = size + "px";
      bubble.style.left = Math.random() * 100 + "%";
      bubble.style.animationDuration = (7 + Math.random() * 10) + "s";
      bubble.style.animationDelay = Math.random() * 8 + "s";
      lockBubbles.appendChild(bubble);
    }
  }

  // 封面页 — 星星漂浮
  const heroParticles = document.getElementById("hero-particles");
  if (heroParticles) {
    for (let i = 0; i < 18; i++) {
      const star = document.createElement("div");
      star.className = "star";
      star.textContent = "✦";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.fontSize = (0.5 + Math.random() * 1.2) + "rem";
      star.style.animationDelay = Math.random() * 3 + "s";
      star.style.animationDuration = (2 + Math.random() * 3) + "s";
      heroParticles.appendChild(star);
    }
  }
}

// ==========================================
// 📷 Lightbox（增强版：左右切换 + 键盘 + 触摸）
// ==========================================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxCounter = document.getElementById("lightbox-counter");

let galleryImages = [];
let currentImageIndex = 0;

function collectGalleryImages() {
  galleryImages = [];
  const imgs = document.querySelectorAll(".gallery-img, .timeline-img");
  imgs.forEach((img) => {
    if (img.src && img.style.display !== "none" && img.naturalWidth > 0) {
      if (!galleryImages.includes(img)) {
        galleryImages.push(img);
        img.onclick = () => openLightbox(img.src);
      }
    }
  });
}

// ==========================================
// 📸 3D 轮播控制器（通用：照片墙 + 视频集）
// ==========================================

class CarouselController {
  constructor(trackId, dotsId, prevId, nextId, interval = 3500) {
    this.track = document.getElementById(trackId);
    this.dotsContainer = document.getElementById(dotsId);
    this.prevBtn = document.getElementById(prevId);
    this.nextBtn = document.getElementById(nextId);
    this.items = [];
    this.dots = [];
    this.currentIndex = 0;
    this.timer = null;
    this.interval = interval;
    this.onShow = null; // 可选：每次切换时的回调

    if (!this.track) return;

    this.init();
  }

  init() {
    this.items = Array.from(this.track.querySelectorAll(".carousel-item"));
    if (this.items.length === 0) return;

    // 创建指示点 — 仅 3 个
    if (this.dotsContainer) {
      this.dotsContainer.innerHTML = "";
      for (let i = 0; i < 3; i++) {
        const dot = document.createElement("button");
        dot.className = "slide-dot";
        // 点击 3 个点分别跳转到第 1/2/3 个位置（或按比例）
        const targetIndex = Math.floor((i / 2) * (this.items.length - 1));
        dot.addEventListener("click", () => this.goTo(targetIndex));
        this.dotsContainer.appendChild(dot);
      }
      this.dots = Array.from(this.dotsContainer.querySelectorAll(".slide-dot"));
    }

    // Prev / Next 按钮
    if (this.prevBtn) this.prevBtn.addEventListener("click", () => this.prev());
    if (this.nextBtn) this.nextBtn.addEventListener("click", () => this.next());

    // 点击中间项 → Lightbox（仅照片有）
    this.items.forEach((item) => {
      const img = item.querySelector("img");
      if (img) {
        img.addEventListener("click", (e) => {
          // 只有中间高亮状态的项才响应点击
          if (item.classList.contains("active")) {
            e.stopPropagation();
            openLightbox(img.src);
          }
        });
      }
    });

    // 初始显示并启动自动轮播
    this.goTo(0, true);
  }

  goTo(index, restartTimer = true) {
    if (index < 0 || index >= this.items.length) return;

    const total = this.items.length;

    this.items.forEach((item, i) => {
      item.classList.remove("active", "prev", "next");

      if (i === index) {
        item.classList.add("active");
      } else if (i === (index - 1 + total) % total) {
        item.classList.add("prev");
      } else if (i === (index + 1) % total) {
        item.classList.add("next");
      }
      // 其余项不可见（opacity:0）
    });

    // 更新指示点
    if (this.dots.length) {
      this.dots.forEach((d) => d.classList.remove("active"));
      if (this.dots[index]) this.dots[index].classList.add("active");
    }

    this.currentIndex = index;

    if (this.onShow) this.onShow(index);

    if (restartTimer) this.start();
  }

  next() {
    this.goTo((this.currentIndex + 1) % this.items.length);
  }

  prev() {
    this.goTo((this.currentIndex - 1 + this.items.length) % this.items.length);
  }

  start() {
    this.stop();
    if (this.items.length <= 1) return;
    // interval 为 0 表示禁用自动切换
    if (this.interval <= 0) return;
    this.timer = setInterval(() => this.next(), this.interval);
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}

// 全局轮播实例
let photoCarousel = null;
let videoCarousel = null;

function initPhotoCarousel() {
  photoCarousel = new CarouselController(
    "photo-track",    // trackId
    "slide-dots",     // dotsId
    "photo-prev",     // prevId
    "photo-next",     // nextId
    2500              // 每 2.5 秒切换
  );
}

function initVideoCarousel() {
  // 视频轮播：interval 设为 0 表示不自动切换，完全由 ended 事件驱动
  videoCarousel = new CarouselController(
    "video-track",
    "video-dots",
    "video-prev",
    "video-next",
    0                 // 0 = 禁用自动定时器
  );

  // 视频连播：当前播放结束 → 自动切换到下一个（播完最后一个就停止，不循环）
  const videos = document.querySelectorAll("#video-track .video-player");
  videos.forEach((video, index) => {
    // 视频播放时 → 暂停 BGM
    video.addEventListener("play", () => {
      if (isMusicPlaying) {
        bgm.pause();
      }
    });
    // 视频暂停时 → 恢复 BGM
    video.addEventListener("pause", () => {
      if (isMusicPlaying && bgm.paused) {
        bgm.play().catch(() => {});
      }
    });
    // 视频播放结束时 → 恢复 BGM，并自动切换到下一个
    video.addEventListener("ended", () => {
      // 恢复 BGM
      if (isMusicPlaying && bgm.paused) {
        bgm.play().catch(() => {});
      }
      const nextIndex = index + 1;
      if (nextIndex >= videos.length) {
        // 最后一个视频播完了 → 停止，不再循环
        return;
      }
      videoCarousel.goTo(nextIndex);
      const nextVideo = videos[nextIndex];
      if (nextVideo) {
        nextVideo.play().catch(() => {});
      }
    });
  });

  // 进入视频页时，自动开始播放第一个视频
  if (videos.length > 0) {
    setTimeout(() => {
      videos[0].play().catch(() => {});
    }, 500);
  }
}

function openLightbox(src) {
  if (galleryImages.length === 0) collectGalleryImages();
  currentImageIndex = galleryImages.findIndex((img) => img.src === src);
  if (currentImageIndex === -1) currentImageIndex = 0;
  updateLightboxImage();
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function updateLightboxImage() {
  const img = galleryImages[currentImageIndex];
  if (img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || "照片";
    if (lightboxCounter) {
      lightboxCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
    }
    // 没有图片时隐藏导航按钮
    const hasMultiple = galleryImages.length > 1;
    lightboxPrev.style.display = hasMultiple ? "" : "none";
    lightboxNext.style.display = hasMultiple ? "" : "none";
    lightboxCounter.style.display = hasMultiple ? "" : "none";
  }
}

function showPrevImage() {
  if (galleryImages.length === 0) return;
  currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
  updateLightboxImage();
}

function showNextImage() {
  if (galleryImages.length === 0) return;
  currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
  updateLightboxImage();
}

function closeLightboxFn() {
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightboxFn);
lightboxPrev.addEventListener("click", (e) => { e.stopPropagation(); showPrevImage(); });
lightboxNext.addEventListener("click", (e) => { e.stopPropagation(); showNextImage(); });
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightboxFn();
});

document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightboxFn();
  if (e.key === "ArrowLeft") showPrevImage();
  if (e.key === "ArrowRight") showNextImage();
});

let lbTouchStartX = 0;
let lbTouchEndX = 0;

lightbox.addEventListener("touchstart", (e) => {
  lbTouchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener("touchend", (e) => {
  lbTouchEndX = e.changedTouches[0].screenX;
  const diff = lbTouchStartX - lbTouchEndX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) showNextImage();
    else showPrevImage();
  }
}, { passive: true });

// ==========================================
// 💌 信封展开
// ==========================================
const envelope = document.getElementById("envelope");
const letterPaper = document.getElementById("letter-paper");

if (envelope) {
  envelope.addEventListener("click", () => {
    envelope.classList.add("opened");
    setTimeout(() => {
      letterPaper.classList.add("opened");
    }, 400);
  });
}

// ==========================================
// 📅 天数计数器
// ==========================================
let counterTimer = null;

function updateDaysCounter() {
  if (!CONFIG.startDate) return;
  const start = new Date(CONFIG.startDate);
  const counterEl = document.getElementById("days-counter");
  if (!counterEl) return;

  function tick() {
    const now = new Date();
    const diffMs = now - start;

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    counterEl.textContent =
      `${days}天 ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  // 立即执行一次
  tick();
  // 每秒更新
  if (counterTimer) clearInterval(counterTimer);
  counterTimer = setInterval(tick, 1000);
}

function animateNumber(element, from, to, duration) {
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (to - from) * eased);
    element.textContent = current + " 天";
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ==========================================
// 🎨 填充配置
// ==========================================
function applyConfig() {
  const titleEl = document.getElementById("hero-title");
  const subtitleEl = document.getElementById("hero-subtitle");
  const dateEl = document.getElementById("hero-date");
  const descEl = document.getElementById("hero-desc");

  if (titleEl) titleEl.textContent = CONFIG.siteTitle;
  if (subtitleEl) subtitleEl.textContent = CONFIG.siteSubtitle;
  if (dateEl) dateEl.textContent = CONFIG.siteDate;
  if (descEl) descEl.textContent = CONFIG.siteDesc;
  document.title = CONFIG.siteTitle;
}

applyConfig();
