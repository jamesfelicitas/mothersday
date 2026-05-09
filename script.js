const canvas = document.getElementById('petal-canvas');
const ctx = canvas.getContext('2d');
const PETALS = ['🌸', '🌷', '🌼', '🌺', '🌹', '🏵️'];
let petals = [];
let raf = null;
let frame = 0;

function resizeCanvas() {
  const intro = document.getElementById('intro');
  canvas.width = intro.offsetWidth;
  canvas.height = intro.offsetHeight;
}

function makePetal() {
  return {
    x: Math.random() * canvas.width,
    y: -40,
    emoji: PETALS[Math.floor(Math.random() * PETALS.length)],
    size: 16 + Math.random() * 18,
    speed: 0.6 + Math.random() * 1.2,
    drift: (Math.random() - 0.5) * 0.8,
    spin: (Math.random() - 0.5) * 0.04,
    angle: Math.random() * Math.PI * 2,
    sway: Math.random() * 0.02,
    swayOff: Math.random() * 100,
    opacity: 0.7 + Math.random() * 0.3
  };
}

function initPetals() {
  petals = [];
  for (let index = 0; index < 28; index += 1) {
    const petal = makePetal();
    petal.y = Math.random() * canvas.height;
    petals.push(petal);
  }
}

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  frame += 1;

  if (frame % 40 === 0 && petals.length < 35) {
    petals.push(makePetal());
  }

  for (let index = petals.length - 1; index >= 0; index -= 1) {
    const petal = petals[index];
    petal.y += petal.speed;
    petal.x += petal.drift + Math.sin(frame * petal.sway + petal.swayOff) * 0.5;
    petal.angle += petal.spin;

    ctx.save();
    ctx.globalAlpha = petal.opacity;
    ctx.translate(petal.x, petal.y);
    ctx.rotate(petal.angle);
    ctx.font = `${petal.size}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(petal.emoji, 0, 0);
    ctx.restore();

    if (petal.y > canvas.height + 50) {
      petals.splice(index, 1);
    }
  }

  raf = requestAnimationFrame(animatePetals);
}

function stopPetals() {
  if (raf !== null) {
    cancelAnimationFrame(raf);
    raf = null;
  }
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initPetals();
});

resizeCanvas();
initPetals();
animatePetals();

const intro = document.getElementById('intro');
const main = document.getElementById('main');
const enterBtn = document.getElementById('enter-btn');
const backBtn = document.getElementById('back-btn');
const carouselElement = document.getElementById('photoCarousel');
const carouselInner = document.getElementById('carousel-inner');
const carouselIndicators = document.getElementById('carousel-indicators');
const emptySlide = document.getElementById('empty-slide');

let carousel = null;
const bgm = document.getElementById('bgm');
const motherDaySong = 'music/Slipping Through My Fingers.mp3';

function stopMotherDayMusic() {
  if (!bgm) {
    return;
  }

  bgm.pause();
  bgm.currentTime = 0;
}

function playMotherDayMusic() {
  if (!bgm) {
    return;
  }

  bgm.src = motherDaySong;
  bgm.currentTime = 0;
  bgm.play().catch(() => {});
}

function getCarouselInstance() {
  if (!window.bootstrap || !carouselElement) {
    return null;
  }

  carousel = bootstrap.Carousel.getOrCreateInstance(carouselElement, {
    interval: 5000,
    pause: false,
    ride: false,
    wrap: true,
    touch: true
  });

  return carousel;
}

if (carouselElement) {
  carouselElement.addEventListener('slid.bs.carousel', event => {
    cur = event.to;
    updateCount();
    updateThumbs();
  });
}

enterBtn.addEventListener('click', () => {
  stopPetals();
  intro.style.display = 'none';
  main.style.display = 'flex';
  renderCarousel(cur);
  playMotherDayMusic();
});

function returnToFlowers() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }

  stopMotherDayMusic();

  playing = false;
  const playIcon = document.getElementById('play-icon');
  const playLabel = document.getElementById('play-lbl');
  if (playIcon) {
    playIcon.textContent = '▶';
  }
  if (playLabel) {
    playLabel.textContent = 'Play';
  }
  intro.style.display = 'flex';
  main.style.display = 'none';
  frame = 0;
  resizeCanvas();
  initPetals();
  animatePetals();
}

backBtn.addEventListener('click', returnToFlowers);

let muted = false;

function loadURL() {}

const musicInput = document.getElementById('mus-in');
musicInput.addEventListener('change', event => {
  const file = event.target.files[0];
  if (!file) {
    return;
  }

  bgm.src = URL.createObjectURL(file);
  bgm.play().catch(() => {});
});

function toggleMute() {
  muted = !muted;
  bgm.muted = muted;
  document.getElementById('vol-icon').textContent = muted ? '🔇' : '🔊';
}

const photos = [
  'pictures/04e40b4c-cb1d-4bcc-abe3-ca3347c235bb.jpg',
  'pictures/2.jpg',
  'pictures/44291565_2265967660111712_2367202020105912320_n.jpg',
  'pictures/0506707f-5d3c-4db1-9ca5-a6d23a956366.jpg',
  'pictures/12436c06-fae8-44c8-bb77-a1092110155d.jpg',
  'pictures/139ae178-d334-4d10-8d6e-0b3c5a4e47e1.jpg',
  'pictures/17dbf020-57b6-4e73-ad37-f8880fdff8bc.jpg',
  'pictures/22511831-84b6-4cc9-9676-1e65c9b18685.jpg',
  'pictures/3d5d07eb-d415-4d8b-969c-fb1aaedfe64f.jpg',
  'pictures/3dc205dd-55b9-48fe-bf23-5534fd5bdbe9.jpg',
  'pictures/4f3d9999-53fb-4427-9b74-3331ebf3ee7a.jpg',
  'pictures/575d1f92-073e-47cb-a631-bfc81188ae06.jpg',
  'pictures/5c4968ad-3a5c-4a6a-b7f4-dc8973a0fb45.jpg',
  'pictures/910dc312-d0e0-47ed-bd8e-7f641b788706.jpg',
  'pictures/98d20b39-6df1-4d6c-ac17-858560d6274f.jpg',
  'pictures/a18e754f-3ac6-418d-b30d-703d3e0584e1.jpg',
  'pictures/a43b377b-3a66-4eee-b701-4b0b4f1c2ee5.jpg',
  'pictures/a507a051-d40d-41dc-8a21-a29a50f27d59.jpg',
  'pictures/ab577ef7-2516-4ff5-89f0-259637a0274e.jpg',
  'pictures/b34c3b99-382b-4d9e-a3ff-cae00c5e256b.jpg',
  'pictures/bcc7039c-eed3-45f3-bb00-f6bbea4eded6.jpg',
  'pictures/1.jpg',
  'pictures/bdb0751b-3542-4852-bbae-bc014455b214.jpg',
  'pictures/c0d8067d-1d24-48a0-996d-42cbd55b0fdd.jpg',
  'pictures/c487fd1a-5df4-4c29-bd65-744d19efa7c7.jpg',
  'pictures/dcec5632-4492-41c1-bdc3-76a6af47550d.jpg',
  'pictures/df7fa300-7a19-4fbe-9502-42396cefc5a8.jpg',
  'pictures/ebe81122-9279-4536-8681-1dfc054f4eb3.jpg',
  'pictures/f5c9613d-a895-42ca-95a4-d4d9d5fcbefb.jpg',
  'pictures/f8fe9277-d2ce-4723-893a-7bcc06d7c063.jpg',
  'pictures/fa499a8d-b17c-4981-a720-0f5734fac4c1.jpg',
  'pictures/fc11e3f5-ddd8-4bd5-8f3e-ae472e90252a.jpg',
  'pictures/fdbe75c6-a1d0-46b2-8872-9ffa7cac7372.jpg',
    'pictures/4.jpg',
    'pictures/5.jpg',
    'pictures/6.jpg',
    'pictures/7.jpg',
    'pictures/8.jpg',
    'pictures/9.jpg',
    'pictures/10.jpg',
    'pictures/11.jpg',
    'pictures/12.jpg',
    'pictures/13.jpg',
    'pictures/14.jpg',
    'pictures/15.jpg',
];
let cur = 0;
let playing = false;
let timer = null;
let iv = 3500;

const fileIn = document.getElementById('file-in');
const ss = document.getElementById('slideshow');
const thumbs = document.getElementById('thumbs');
const choosePhotosBtn = document.getElementById('choose-photos-btn');
const chooseFolderBtn = document.getElementById('choose-folder-btn');
const resetBtn = document.getElementById('reset-btn');

if (fileIn) {
  fileIn.addEventListener('change', event => loadFiles(event.target.files));
}

const albumShell = document.getElementById('album-shell');

if (albumShell) {
  albumShell.addEventListener('dragover', event => {
    event.preventDefault();
    albumShell.classList.add('dragover');
  });

  albumShell.addEventListener('dragleave', () => albumShell.classList.remove('dragover'));
  albumShell.addEventListener('drop', event => {
    event.preventDefault();
    albumShell.classList.remove('dragover');
    loadFiles(event.dataTransfer.files);
  });
}

if (choosePhotosBtn && fileIn) {
  choosePhotosBtn.addEventListener('click', event => {
    event.stopPropagation();
    fileIn.removeAttribute('webkitdirectory');
    fileIn.click();
  });
}

if (chooseFolderBtn && fileIn) {
  chooseFolderBtn.addEventListener('click', event => {
    event.stopPropagation();
    fileIn.setAttribute('webkitdirectory', '');
    fileIn.click();
  });
}

const addMoreBtn = document.getElementById('add-more');
if (addMoreBtn && fileIn) {
  addMoreBtn.addEventListener('click', () => fileIn.click());
}

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    cur = 0;
    playing = false;
    if (fileIn) {
      fileIn.value = '';
    }

    if (carousel) {
      carousel.dispose();
      carousel = null;
    }

    carouselInner.innerHTML = '';
    carouselIndicators.innerHTML = '';

    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }

    const playIcon = document.getElementById('play-icon');
    const playLabel = document.getElementById('play-lbl');
    if (playIcon) {
      playIcon.textContent = '▶';
    }
    if (playLabel) {
      playLabel.textContent = 'Play';
    }
    thumbs.innerHTML = '';
    updateCount();
    renderCarousel(0);
  });
}

const loadBtn = document.getElementById('load-btn');
if (loadBtn) {
  loadBtn.addEventListener('click', loadURL);
}

const uploadSongBtn = document.getElementById('upload-song-btn');
if (uploadSongBtn) {
  uploadSongBtn.addEventListener('click', () => musicInput.click());
}

const muteBtn = document.getElementById('mute-btn');
if (muteBtn) {
  muteBtn.addEventListener('click', toggleMute);
}
const playBtn = document.getElementById('play-btn');
if (playBtn) {
  playBtn.addEventListener('click', togglePlay);
}

const speedSelect = document.getElementById('speed');
if (speedSelect) {
  speedSelect.addEventListener('change', changeSpeed);
}

function renderCarousel(startIndex = 0) {
  if (!carouselInner || !carouselIndicators) {
    return;
  }

  if (!photos.length) {
    if (carousel) {
      carousel.dispose();
      carousel = null;
    }

    carouselInner.innerHTML = '';
    carouselIndicators.innerHTML = '';
    if (carouselElement) {
      carouselElement.style.display = 'none';
    }
    if (emptySlide) {
      emptySlide.style.display = 'flex';
    }
    return;
  }

  if (emptySlide) {
    emptySlide.style.display = 'none';
  }
  if (carouselElement) {
    carouselElement.style.display = 'block';
  }

  if (carousel) {
    carousel.dispose();
    carousel = null;
  }

  carouselInner.innerHTML = '';
  carouselIndicators.innerHTML = '';

  photos.forEach((src, index) => {
    const indicator = document.createElement('button');
    indicator.type = 'button';
    indicator.dataset.bsTarget = '#photoCarousel';
    indicator.dataset.bsSlideTo = String(index);
    indicator.setAttribute('aria-label', `Slide ${index + 1}`);
    if (index === startIndex) {
      indicator.classList.add('active');
      indicator.setAttribute('aria-current', 'true');
    }
    carouselIndicators.appendChild(indicator);

    const item = document.createElement('div');
    item.className = `carousel-item${index === startIndex ? ' active' : ''}`;

    const image = document.createElement('img');
    image.src = src;
    image.alt = `Photo ${index + 1}`;
    image.className = 'd-block';

    item.appendChild(image);
    carouselInner.appendChild(item);
  });

  const instance = getCarouselInstance();
  if (instance) {
    instance.to(startIndex);
    instance.cycle();
  }
}

function loadFiles(files) {
  const arr = Array.from(files).filter(file => file.type.startsWith('image/'));
  if (!arr.length) {
    return;
  }

  let done = 0;
  const fresh = photos.length === 0;

  arr.forEach(file => {
    const reader = new FileReader();
    reader.onload = event => {
      photos.push(event.target.result);
      done += 1;

      if (done === arr.length) {
        ss.style.display = 'flex';
        fileIn.removeAttribute('webkitdirectory');
        fileIn.value = '';

        cur = fresh ? 0 : cur;
        renderCarousel(cur);
        buildThumbs();
        updateCount();
      }
    };

    reader.readAsDataURL(file);
  });
}

function show(index) {
  if (!photos.length) {
    return;
  }

  cur = (index + photos.length) % photos.length;
  const instance = getCarouselInstance();
  if (instance) {
    instance.to(cur);
  } else {
    renderCarousel(cur);
  }
  updateCount();
  updateThumbs();
}

function go(direction) {
  if (!photos.length) {
    return;
  }

  const instance = getCarouselInstance();
  if (!instance) {
    return;
  }

  if (direction > 0) {
    instance.next();
  } else {
    instance.prev();
  }
}

function togglePlay() {
  if (!photos.length) {
    return;
  }

  playing = !playing;
  document.getElementById('play-icon').textContent = playing ? '⏸' : '▶';
  document.getElementById('play-lbl').textContent = playing ? 'Pause' : 'Play';

  if (playing) {
    timer = window.setInterval(() => {
      const instance = getCarouselInstance();
      if (instance) {
        instance.next();
      }
    }, iv);
  } else if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
}

function changeSpeed() {
  iv = parseInt(document.getElementById('speed').value, 10);
  if (playing) {
    if (timer !== null) {
      clearInterval(timer);
    }
    timer = window.setInterval(() => go(1), iv);
  }
}

function updateCount() {
  document.getElementById('cur').textContent = photos.length ? cur + 1 : 0;
  document.getElementById('tot').textContent = photos.length;
}

function buildThumbs() {
  thumbs.innerHTML = '';
  photos.forEach((src, index) => {
    const thumb = document.createElement('img');
    thumb.src = src;
    thumb.className = `thumb${index === cur ? ' on' : ''}`;
    thumb.alt = `Photo ${index + 1}`;
    thumb.addEventListener('click', () => show(index));
    thumbs.appendChild(thumb);
  });
}

function updateThumbs() {
  document.querySelectorAll('.thumb').forEach((thumb, index) => {
    thumb.classList.toggle('on', index === cur);
  });
}
