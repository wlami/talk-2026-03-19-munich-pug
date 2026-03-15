import { slides } from '../data/slides';

const BROADCAST_CHANNEL = 'slide-presenter-sync';
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

function slideUrl(slug: string): string {
  return `${BASE}/slides/${slug}/`;
}

function getCurrentSlug(): string {
  const match = window.location.pathname.match(/\/slides\/(\d+)/);
  return match ? match[1] : '01';
}

function getCurrentIndex(): number {
  const slug = getCurrentSlug();
  return slides.findIndex((s) => s.slug === slug);
}

function revealNext(): boolean {
  const items = document.querySelectorAll('.reveal-item:not(.revealed)');
  if (items.length === 0) return false;
  items[0].classList.add('revealed');
  broadcastRevealState();
  return true;
}

function nextSlide() {
  if (revealNext()) return;
  const idx = getCurrentIndex();
  const nextIdx = idx + 1;
  if (nextIdx >= slides.length) return;

  const slide = document.querySelector('.slide');
  if (slide) {
    // Remove glass, brighten video, fade content
    slide.classList.remove('slide--content-visible', 'slide--video-playing');
    slide.classList.add('slide--leaving');
  }

  document.documentElement.classList.remove('nav-backward');

  setTimeout(() => {
    window.location.href = slideUrl(slides[nextIdx].slug);
  }, 500);
}

function prevSlide() {
  const idx = getCurrentIndex();
  if (idx <= 0) return;
  document.documentElement.classList.add('nav-backward');
  window.location.href = slideUrl(slides[idx - 1].slug);
}

function navigateToSlide(index: number, direction: 'forward' | 'backward' = 'forward') {
  if (index < 0 || index >= slides.length) return;
  if (direction === 'backward') {
    document.documentElement.classList.add('nav-backward');
  } else {
    document.documentElement.classList.remove('nav-backward');
  }
  window.location.href = slideUrl(slides[index].slug);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

function openPresenter() {
  window.open(`${BASE}/presenter/`, 'presenter', 'width=1200,height=800');
}

function broadcastSlideChange() {
  try {
    const channel = new BroadcastChannel(BROADCAST_CHANNEL);
    channel.postMessage({
      type: 'slide-change',
      index: getCurrentIndex(),
      slug: getCurrentSlug(),
    });
    channel.close();
  } catch {
    // BroadcastChannel not supported
  }
}

function broadcastRevealState() {
  try {
    const total = document.querySelectorAll('.reveal-item').length;
    const revealed = document.querySelectorAll('.reveal-item.revealed').length;
    const channel = new BroadcastChannel(BROADCAST_CHANNEL);
    channel.postMessage({
      type: 'reveal-update',
      index: getCurrentIndex(),
      revealed,
      total,
    });
    channel.close();
  } catch {
    // BroadcastChannel not supported
  }
}

// Story video: autoplay and reveal content when nearly done
function initStoryVideo() {
  const video = document.querySelector('video.story-bg') as HTMLVideoElement;
  const slide = document.querySelector('.slide');
  if (!video || !slide) return;

  // Content starts hidden (CSS handles this via .slide--video-playing)
  slide.classList.add('slide--video-playing');

  video.currentTime = 0;
  video.play().catch(() => {
    // Video failed, show content immediately
    slide.classList.remove('slide--video-playing');
    slide.classList.add('slide--content-visible');
  });

  const checkProgress = () => {
    if (video.paused || video.ended) return;
    const timeLeft = video.duration - video.currentTime;
    if (timeLeft <= 0.5) {
      // Dim video, reveal content
      slide.classList.remove('slide--video-playing');
      slide.classList.add('slide--content-visible');
      return;
    }
    requestAnimationFrame(checkProgress);
  };

  video.addEventListener('playing', () => {
    requestAnimationFrame(checkProgress);
  }, { once: true });

  // Safety fallback
  video.addEventListener('ended', () => {
    slide.classList.remove('slide--video-playing');
    slide.classList.add('slide--content-visible');
  }, { once: true });

  // If video is very short or already loaded past threshold
  video.addEventListener('loadedmetadata', () => {
    if (video.duration < 1) {
      slide.classList.remove('slide--video-playing');
      slide.classList.add('slide--content-visible');
    }
  }, { once: true });
}

function handleKeydown(e: KeyboardEvent) {
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

  switch (e.key) {
    case 'ArrowRight':
    case ' ':
    case 'PageDown':
      e.preventDefault();
      nextSlide();
      break;
    case 'ArrowLeft':
    case 'PageUp':
      e.preventDefault();
      prevSlide();
      break;
    case 'f':
      e.preventDefault();
      toggleFullscreen();
      break;
    case 'p':
      e.preventDefault();
      openPresenter();
      break;
    case 'Home':
      e.preventDefault();
      navigateToSlide(0, 'backward');
      break;
    case 'End':
      e.preventDefault();
      navigateToSlide(slides.length - 1, 'forward');
      break;
  }
}

// Initialize
document.addEventListener('keydown', handleKeydown);
broadcastSlideChange();
initStoryVideo();

// Re-init after Astro view transitions
document.addEventListener('astro:page-load', () => {
  broadcastSlideChange();
  initStoryVideo();
});
