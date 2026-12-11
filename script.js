// Year
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

// Lightbox with Diagram Caption Support
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox ? lightbox.querySelector('.lightbox-img') : null;
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

document.querySelectorAll('.lightbox-trigger').forEach(img => {
  img.addEventListener('click', () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    const captionText = img.getAttribute('data-caption') || img.alt;
    if (lightboxCaption) {
      lightboxCaption.innerHTML = captionText;
      lightboxCaption.style.display = captionText ? 'block' : 'none';
    }
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// Safe Scroll Reveal Animation (Only targets individual cards, never outer wrappers)
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.02, rootMargin: '0px 0px -20px 0px' });

document.querySelectorAll('.job').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  observer.observe(el);
});

// Fallback: Ensure all elements are visible after 800ms even on small/tall viewports
setTimeout(() => {
  document.querySelectorAll('.job').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });
}, 800);

// Video autoplay on viewport (optimized)
const videoStates = new WeakMap();

function getVideoState(video) {
  if (!videoStates.has(video)) {
    videoStates.set(video, { isPlaying: false, lastTime: 0 });
  }
  return videoStates.get(video);
}

const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const video = entry.target;
    const state = getVideoState(video);

    if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
      if (!state.isPlaying && video.paused) {
        state.isPlaying = true;
        video.play().catch(() => { state.isPlaying = false; });
      }
    } else {
      if (state.isPlaying && !video.paused) {
        state.lastTime = video.currentTime;
        video.pause();
        state.isPlaying = false;
      }
    }
  });
}, { threshold: [0, 0.5, 1], rootMargin: '0px' });

document.querySelectorAll('video').forEach(video => {
  video.muted = true;
  video.playsInline = true;
  video.preload = 'metadata';
  videoObserver.observe(video);
});
