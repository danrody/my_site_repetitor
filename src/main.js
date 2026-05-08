import './styles.css';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import mojs from '@mojs/core';
import tutorPhoto from '../Вставленное изображение.png';

gsap.registerPlugin(ScrollTrigger);

const CONTACTS = {
  telegram: 'https://t.me/+79112144170',
  max: 'https://max.ru/+79112144170',
  phone: 'tel:+79112144170',
  phoneLabel: '+7 911 214-41-70',
};

const benefits = [
  {
    value: '97',
    label: 'баллов ЕГЭ',
    text: 'Личный высокий результат и понимание экзамена изнутри.',
  },
  {
    value: '0',
    label: 'шаблонов',
    text: 'Разбираем методы по темам, чтобы ученик видел задачу, а не заученную маску.',
  },
  {
    value: '1',
    label: 'бесплатный старт',
    text: 'На первом занятии определяем пробелы, цель и короткий план подготовки.',
  },
];

const methodCards = [
  ['Диагностика', 'Быстро нахожу слабые темы и показываю, какие задания дают самый быстрый прирост баллов.'],
  ['Методы', 'Ученик учится выбирать путь решения: график, преобразование, оценку, замену или геометрию.'],
  ['Практика ЕГЭ', 'Закрепляем тему на экзаменационных задачах, но не превращаем урок в механическое прорешивание.'],
];

document.querySelector('#app').innerHTML = `
  <header class="site-header" data-animate="fade-down">
    <a class="brand" href="#top" aria-label="На первый экран">
      <span class="brand-mark">∑</span>
      <span>Математика<br />по методам</span>
    </a>
    <nav class="nav-links" aria-label="Разделы сайта">
      <a href="#method">Метод</a>
      <a href="#trial">Пробный урок</a>
      <a href="#contacts">Контакты</a>
    </nav>
    <a class="header-action js-burst" href="${CONTACTS.telegram}">Написать</a>
  </header>

  <main id="top">
    <section class="hero">
      <div class="hero-copy">
        <p class="hero-name" data-animate="fade-up">Родыгин Даниил</p>
        <p class="eyebrow" data-animate="fade-up">Репетитор по математике для ЕГЭ и старшей школы</p>
        <h1 data-animate="headline">Разберем математику как систему, а не набор шаблонов.</h1>
        <p class="hero-lead" data-animate="fade-up">
          Готовлю к экзаменам через методы решения тем: ученик понимает, почему работает ход,
          и переносит его на новые задачи.
        </p>
        <div class="identity-ribbon" data-animate="fade-up">
          <span>ИТМО</span>
          <strong>студент факультета информационной безопасности</strong>
        </div>
        <div class="hero-actions" data-animate="fade-up">
          <a class="button primary js-burst" href="${CONTACTS.telegram}">
            <span>Telegram</span>
            <i>→</i>
          </a>
          <a class="button secondary js-burst" href="${CONTACTS.max}">
            <span>MAX</span>
            <i>↗</i>
          </a>
          <a class="button ghost" href="${CONTACTS.phone}">
            <span>${CONTACTS.phoneLabel}</span>
          </a>
        </div>
        <div class="proof-strip" data-animate="fade-up">
          <span><strong>Родыгин Даниил</strong></span>
          <span>ЕГЭ: <strong>97 баллов</strong></span>
          <span>студент <strong>ИТМО</strong></span>
          <span>первое занятие бесплатно</span>
          <span>онлайн формат</span>
        </div>
      </div>

      <div class="hero-visual" data-animate="scale-in">
        <div class="formula-orbit" aria-hidden="true">
          <span>x² + y² = r²</span>
          <span>sin α</span>
          <span>log₂ x</span>
          <span>f′(x)</span>
        </div>
        <div class="portrait-shell">
          <img src="${tutorPhoto}" alt="Репетитор по математике" />
          <div class="name-card">
            <strong>Даниил</strong>
            <span>ИТМО · инфобез</span>
          </div>
          <div class="score-card">
            <strong>97</strong>
            <span>баллов ЕГЭ</span>
          </div>
        </div>
      </div>
    </section>

    <section class="stats-band" aria-label="Преимущества">
      ${benefits
        .map(
          (item) => `
            <article class="stat-card" data-animate="card">
              <div class="stat-value">${item.value}</div>
              <h2>${item.label}</h2>
              <p>${item.text}</p>
            </article>
          `,
        )
        .join('')}
    </section>

    <section class="method-section" id="method">
      <div class="section-heading" data-animate="fade-up">
        <p class="eyebrow">Как идут занятия</p>
        <h2>Каждая тема превращается в набор рабочих инструментов.</h2>
      </div>
      <div class="method-grid">
        ${methodCards
          .map(
            ([title, text], index) => `
              <article class="method-card" data-animate="card">
                <span class="method-index">0${index + 1}</span>
                <h3>${title}</h3>
                <p>${text}</p>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="trial-section" id="trial">
      <div class="trial-panel" data-animate="panel">
        <div>
          <p class="eyebrow">Первое занятие бесплатно</p>
          <h2>За 45 минут станет ясно, где теряются баллы и какой план даст прогресс.</h2>
        </div>
        <ul class="trial-list">
          <li><span>01</span> мини-диагностика по ключевым темам</li>
          <li><span>02</span> разбор одной задачи несколькими подходами</li>
          <li><span>03</span> персональная траектория подготовки</li>
        </ul>
        <div class="trial-actions">
          <a class="button primary js-burst" href="${CONTACTS.telegram}">
            <span>Записаться в Telegram</span>
            <i>→</i>
          </a>
          <a class="button secondary js-burst" href="${CONTACTS.max}">
            <span>Написать в MAX</span>
            <i>↗</i>
          </a>
        </div>
      </div>
    </section>

    <section class="contacts-section" id="contacts">
      <div class="contacts-copy" data-animate="fade-up">
        <p class="eyebrow">Быстрая связь</p>
        <h2>Напишите, какой класс и цель: ЕГЭ, подтянуть тему или выйти на уверенную базу.</h2>
      </div>
      <div class="contact-buttons" data-animate="fade-up">
        <a class="contact-tile js-burst" href="${CONTACTS.telegram}">
          <strong>Telegram</strong>
          <span>быстрее всего отвечаю здесь</span>
        </a>
        <a class="contact-tile js-burst" href="${CONTACTS.max}">
          <strong>MAX</strong>
          <span>альтернативный мессенджер</span>
        </a>
        <a class="contact-tile" href="${CONTACTS.phone}">
          <strong>${CONTACTS.phoneLabel}</strong>
          <span>звонок или SMS</span>
        </a>
      </div>
    </section>
  </main>

  <aside class="floating-cta" aria-label="Быстрая запись">
    <a class="js-burst" href="${CONTACTS.telegram}">TG</a>
    <a class="js-burst" href="${CONTACTS.max}">MAX</a>
    <a href="${CONTACTS.phone}">☎</a>
  </aside>
`;

const canvas = document.querySelector('#math-scene');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true,
});
const pointer = new THREE.Vector2(0, 0);
const clock = new THREE.Clock();

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.set(0, 0, 8.4);

const group = new THREE.Group();
scene.add(group);

const grid = new THREE.GridHelper(24, 36, 0x2ad1ff, 0x223046);
grid.rotation.x = Math.PI / 2.05;
grid.position.z = -4.5;
grid.material.transparent = true;
grid.material.opacity = 0.18;
scene.add(grid);

const knot = new THREE.Mesh(
  new THREE.TorusKnotGeometry(1.45, 0.085, 240, 18, 2, 5),
  new THREE.MeshBasicMaterial({ color: 0x44d7ff, wireframe: true, transparent: true, opacity: 0.72 }),
);
knot.position.set(2.4, 0.05, -0.6);
group.add(knot);

const sphere = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.1, 2),
  new THREE.MeshBasicMaterial({ color: 0xff6157, wireframe: true, transparent: true, opacity: 0.48 }),
);
sphere.position.set(-3.1, -1.25, -1.4);
group.add(sphere);

const curvePoints = [];
for (let i = 0; i < 180; i += 1) {
  const t = (i / 179) * Math.PI * 4;
  curvePoints.push(new THREE.Vector3((t - Math.PI * 2) * 0.34, Math.sin(t) * 0.62, Math.cos(t) * 0.24));
}
const curve = new THREE.CatmullRomCurve3(curvePoints);
const tube = new THREE.Mesh(
  new THREE.TubeGeometry(curve, 180, 0.025, 8, false),
  new THREE.MeshBasicMaterial({ color: 0xf7c948, transparent: true, opacity: 0.92 }),
);
tube.position.set(-0.55, 1.65, -0.9);
group.add(tube);

const particleGeometry = new THREE.BufferGeometry();
const particleCount = 320;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i += 1) {
  const radius = 3.5 + Math.random() * 5.5;
  const angle = Math.random() * Math.PI * 2;
  positions[i * 3] = Math.cos(angle) * radius;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
  positions[i * 3 + 2] = Math.sin(angle) * radius - 3;
}
particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particles = new THREE.Points(
  particleGeometry,
  new THREE.PointsMaterial({ color: 0xffffff, size: 0.018, transparent: true, opacity: 0.46 }),
);
scene.add(particles);

function resizeScene() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

function animateScene() {
  const elapsed = clock.getElapsedTime();
  group.rotation.y = elapsed * 0.12 + pointer.x * 0.18;
  group.rotation.x = pointer.y * 0.08;
  knot.rotation.x = elapsed * 0.35;
  knot.rotation.z = elapsed * 0.22;
  sphere.rotation.y = -elapsed * 0.2;
  tube.rotation.z = Math.sin(elapsed * 0.45) * 0.18;
  particles.rotation.y = elapsed * 0.025;
  grid.position.y = Math.sin(elapsed * 0.4) * 0.08;
  renderer.render(scene, camera);
  requestAnimationFrame(animateScene);
}

window.addEventListener('resize', resizeScene);
window.addEventListener('pointermove', (event) => {
  pointer.x = event.clientX / window.innerWidth - 0.5;
  pointer.y = event.clientY / window.innerHeight - 0.5;
});

animateScene();

gsap.set('[data-animate]', { opacity: 0 });

gsap.fromTo(
  '[data-animate="headline"]',
  { opacity: 0, y: 36, filter: 'blur(16px)' },
  { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.05, ease: 'power4.out', delay: 0.2 },
);

gsap.utils.toArray('[data-animate="fade-up"]').forEach((element, index) => {
  gsap.fromTo(
    element,
    { opacity: 0, y: 28, filter: 'blur(10px)' },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.85,
      delay: Math.min(index * 0.08, 0.3),
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 88%' },
    },
  );
});

gsap.utils.toArray('[data-animate="card"]').forEach((element) => {
  gsap.fromTo(
    element,
    { opacity: 0, y: 38, rotateX: 12 },
    {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 86%' },
    },
  );
});

gsap.fromTo(
  '[data-animate="fade-down"]',
  { opacity: 0, y: -18 },
  { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.05 },
);

gsap.fromTo(
  '[data-animate="scale-in"]',
  { opacity: 0, scale: 0.9, rotate: -2 },
  { opacity: 1, scale: 1, rotate: 0, duration: 1.1, ease: 'elastic.out(1, 0.72)', delay: 0.42 },
);

gsap.fromTo(
  '[data-animate="panel"]',
  { opacity: 0, y: 44, scale: 0.96 },
  {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.trial-panel', start: 'top 80%' },
  },
);

gsap.to('.formula-orbit span', {
  y: (index) => (index % 2 === 0 ? -14 : 14),
  rotate: (index) => (index % 2 === 0 ? 4 : -4),
  duration: 2.8,
  repeat: -1,
  yoyo: true,
  stagger: 0.16,
  ease: 'sine.inOut',
});

gsap.to('.portrait-shell', {
  y: -10,
  duration: 3.4,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
});

document.querySelectorAll('.js-burst').forEach((button) => {
  const burst = new mojs.Burst({
    parent: button,
    radius: { 0: 48 },
    count: 10,
    children: {
      shape: 'polygon',
      points: 3,
      radius: { 8: 0 },
      fill: ['#44d7ff', '#ff6157', '#f7c948', '#ffffff'],
      duration: 780,
      easing: 'quad.out',
    },
  });

  button.addEventListener('mouseenter', () => burst.replay());
  button.addEventListener('focus', () => burst.replay());
  button.addEventListener('click', () => burst.replay());
});

document.querySelectorAll('.button, .contact-tile, .method-card, .stat-card').forEach((element) => {
  element.addEventListener('pointermove', (event) => {
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    element.style.setProperty('--my', `${event.clientY - rect.top}px`);
  });
});
