import { slides } from '../data/slides';

const BROADCAST_CHANNEL = 'slide-presenter-sync';
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

let currentIndex = 0;
let startTime = Date.now();

function updatePresenterView(index: number) {
  currentIndex = index;
  const slide = slides[index];
  const nextSlide = index < slides.length - 1 ? slides[index + 1] : null;

  // Update current slide info
  const currentTitle = document.getElementById('current-title');
  if (currentTitle) currentTitle.textContent = `${slide.slug}. ${slide.title}`;

  // Update current slide iframe
  const currentFrame = document.getElementById('current-frame') as HTMLIFrameElement;
  if (currentFrame) currentFrame.src = `${BASE}/slides/${slide.slug}/`;

  // Update next slide preview
  const nextFrame = document.getElementById('next-frame') as HTMLIFrameElement;
  const nextTitle = document.getElementById('next-title');
  if (nextSlide) {
    if (nextFrame) nextFrame.src = `${BASE}/slides/${nextSlide.slug}/`;
    if (nextTitle) nextTitle.textContent = `Next: ${nextSlide.title}`;
  } else {
    if (nextFrame) nextFrame.src = 'about:blank';
    if (nextTitle) nextTitle.textContent = 'End of presentation';
  }

  // Update notes
  const notes = document.getElementById('notes');
  if (notes) notes.textContent = slide.notes || '(no notes)';

  // Update progress
  const progress = document.getElementById('progress-text');
  if (progress) progress.textContent = `${index + 1} / ${slides.length}`;
}

function updateTimer() {
  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
  const seconds = (elapsed % 60).toString().padStart(2, '0');
  const timer = document.getElementById('timer');
  if (timer) timer.textContent = `${minutes}:${seconds}`;
  requestAnimationFrame(updateTimer);
}

// Listen for slide changes from main window
const channel = new BroadcastChannel(BROADCAST_CHANNEL);
channel.addEventListener('message', (e) => {
  if (e.data.type === 'slide-change') {
    updatePresenterView(e.data.index);
  }
});

// Initialize
updatePresenterView(0);
updateTimer();
