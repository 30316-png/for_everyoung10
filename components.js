// ===== Tailwind config + Navbar + Footer + Lightbox + Image fallback (ใช้ร่วมกันทุกหน้า) =====
tailwind.config = { theme: { extend: {
  colors: { floral: '#FFFAF0', oat: '#E8DCC4', taupe: '#8B7765', ink: '#4A3F35' },
  fontFamily: { serif: ['"Noto Serif Thai"', 'serif'], sans: ['Sarabun', 'sans-serif'] }
} } };

const PAGES = [['index.html','หน้าแรก'],['about.html','เกี่ยวกับฉัน'],['projects.html','ผลงาน'],['activities.html','กิจกรรมและเกียรติบัตร'],['contact.html','ติดต่อ']];
const CURRENT = location.pathname.split('/').pop() || 'index.html';
const LINKS = PAGES.map(([h,t]) => `<a href="${h}" ${h===CURRENT?'aria-current="page"':''} class="px-3 py-2 rounded-full text-sm whitespace-nowrap ${h===CURRENT?'bg-taupe text-floral':'hover:bg-oat'}">${t}</a>`).join('');

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('navbar').innerHTML = `
  <header class="sticky top-0 z-40 bg-floral/90 backdrop-blur border-b border-oat">
    <div class="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
      <a href="index.html" class="font-serif font-semibold text-lg text-taupe">กวินธิดา · Portfolio</a>
      <button id="menuBtn" class="md:hidden text-2xl px-2" aria-label="เปิดเมนู">☰</button>
      <nav class="hidden md:flex gap-1 ml-auto">${LINKS}</nav>
    </div>
    <nav id="mobileNav" class="hidden md:hidden flex-col px-4 pb-3 gap-1">${LINKS}</nav>
  </header>`;
  document.getElementById('menuBtn').onclick = () => { const n = document.getElementById('mobileNav'); n.classList.toggle('hidden'); n.classList.toggle('flex'); };

  document.getElementById('footer').innerHTML = `
  <footer class="bg-ink text-oat mt-20"><div class="max-w-6xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-3 text-sm">
    <div><p class="font-serif text-lg text-floral">นางสาวกวินธิดา เกียรติ์ภัทรกุล</p><p class="mt-1">โรงเรียนเตรียมอุดมศึกษาพัฒนาการ รัชดา</p></div>
    <div class="flex flex-wrap gap-x-4 gap-y-1">${PAGES.map(([h,t])=>`<a href="${h}" class="hover:text-floral">${t}</a>`).join('')}</div>
    <p class="md:text-right">© 2026 Student Portfolio · สำหรับ TCAS รอบ Portfolio</p></div></footer>`;

  // Lightbox: คลิกรูปที่มี data-zoom เพื่อขยาย
  const lb = document.createElement('div');
  lb.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-black/80 p-4';
  lb.innerHTML = '<button class="absolute top-4 right-5 text-4xl text-white" aria-label="ปิด">×</button><img class="max-h-[90vh] max-w-full rounded-lg object-contain" alt="">';
  document.body.appendChild(lb);
  const close = () => { lb.classList.add('hidden'); lb.classList.remove('flex'); };
  lb.onclick = close;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', e => {
    const im = e.target.closest('img[data-zoom]');
    if (im) { lb.querySelector('img').src = im.src.replace('w=800','w=1600'); lb.querySelector('img').alt = im.alt; lb.classList.remove('hidden'); lb.classList.add('flex'); }
  });
});

// ถ้ารูปโหลดไม่ได้ ให้แสดงกรอบสีเบจแทน (ไม่มีรูปแตก)
window.addEventListener('error', e => {
  if (e.target.tagName === 'IMG' && !e.target.dataset.fb) {
    e.target.dataset.fb = 1;
    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23E8DCC4'/%3E%3C/svg%3E";
  }
}, true);
