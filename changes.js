import { standard_render } from '/scripts/init.js';

// Dựng header / footer như cũ
standard_render();

const header = document.querySelector('header');

// 1) Đánh dấu tab đang mở (trang chủ gồm /, /index.html, /changes.html)
const current = location.pathname;
const isHome = ['/', '/index.html', '/changes.html'].includes(current);
header.querySelectorAll('#topbox a').forEach(a => {
    const path = new URL(a.href, location.origin).pathname;
    if (path === current || (isHome && path === '/index.html')) {
        a.querySelector('button')?.classList.add('active');
    }
});


form.addEventListener('submit', e => {
    e.preventDefault();
    const query = new FormData(form).get('q').trim();
    if (!query) return;
    // Chưa có dữ liệu tìm kiếm: phát sự kiện để sau này gắn logic vào
    document.dispatchEvent(new CustomEvent('site-search', { detail: { query } }));
});

header.appendChild(form);
