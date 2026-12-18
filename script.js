// Typing effect
const roles = ['Web Developer', 'IT Student', 'Video Editor', 'Creative Coder'];
const typed = document.getElementById('typed');
let r = 0, c = 0, del = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1400); }
  if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 45 : 90);
}
type();

// Scroll progress, back-to-top, active link
const progress = document.getElementById('progress');
const topBtn = document.getElementById('top');
window.addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (scrollY / h * 100) + '%';
  topBtn.classList.toggle('show', scrollY > 500);
}, { passive: true });
topBtn.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

const links = document.getElementById('links');

// Reveal sections, skill bars, counters
function count(el) {
  const to = +el.dataset.count, suf = el.dataset.suffix || '';
  let n = 0; const step = Math.max(1, Math.ceil(to / 40));
  const t = setInterval(() => { n = Math.min(to, n + step); el.textContent = n + suf; if (n >= to) clearInterval(t); }, 40);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('.track i').forEach(b => b.style.width = b.dataset.w + '%');
  if (e.target.classList.contains('stats')) e.target.querySelectorAll('[data-count]').forEach(count);
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll('.reveal, .stats').forEach(el => io.observe(el));
document.querySelectorAll('.track i').forEach(b => b.style.setProperty('--w', b.dataset.w + '%'));

// Highlight current section in the menu
const secs = [...document.querySelectorAll('section[id]')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
secs.forEach(s => spy.observe(s));

// Cursor glow and 3D card tilt (mouse devices only)
if (matchMedia('(hover:hover)').matches) {
  const glow = document.getElementById('glow');
  addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const b = card.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      card.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });
}

// CV download: opens the print dialog, choose "Save as PDF"
document.getElementById('print').onclick = () => window.print();
