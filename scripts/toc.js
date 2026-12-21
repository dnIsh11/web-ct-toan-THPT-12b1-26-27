(function () {
    'use strict';

    const url = new URL('https://example.com');
    const fileName = decodeURIComponent(url.pathname.split('/').pop());
    if (fileName!=="index.html"){
    const NAV = '.linkcontainer';
    const OFFSET = 150;                       // tiêu đề chạm vạch này (px từ mép trên) là "đang đọc"
    const EXPANDED = 'vector-toc-list-item-expanded';
    const ACTIVE = 'vector-toc-list-item-active';
    const CURRENT = 'vector-toc-list-item-current';
    const ITEM = 'li.vector-toc-list-item';

    let items = [];                          // [{li, target}] theo thứ tự xuất hiện trong bài
    let lastShown = null;
    let ticking = false;

    const sublist = li => li.querySelector(':scope > ul.vector-toc-list');
    const hasChildren = li => {
        const ul = sublist(li);
        return !!ul && !!ul.querySelector(':scope > li');
    };

    /* Gắn nút bật/tắt (nếu chưa có) và lập danh sách tiêu đề tương ứng */
    function build() {
        const nav = document.querySelector(NAV);
        items = [];
        if (!nav) return;

        nav.querySelectorAll(ITEM).forEach(li => {
            const link = li.querySelector(':scope > a.vector-toc-link');
            const level = Number(li.getAttribute('data-level'));
            if (!link) return;

            if (hasChildren(li) && !li.querySelector(':scope > .vector-toc-toggle')) {
                const list = sublist(li);
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'vector-toc-toggle';
                btn.style = `left: ${(level-1)*0.9}rem`
                li.classList.add('vector-toc-collapsible');
                li.insertBefore(btn, link);
            }

            let id = (li.getAttribute('id') || '').slice(4);
            const target = id && document.getElementById(id);
            if (target) items.push({ li, target });
        });

    }

    /* Tính mục TOC cần tô đậm / tô đen */
    function update() {
        ticking = false;

        let current = null;
        const doc = document.documentElement;
        const atBottom = window.scrollY > 0 &&
            window.innerHeight + window.scrollY >= doc.scrollHeight - 2;

        if (atBottom && items.length) {
            current = items[items.length - 1];
        } else {
            for (const it of items) {
                if (it.target.getBoundingClientRect().top <= OFFSET) current = it;
                else break;
            }
        }

        /* chuỗi từ mục lớn nhất (cấp 1) xuống mục của tiêu đề hiện tại */
        const chain = [];
        for (let li = current && current.li; li; li = li.parentElement.closest(ITEM)) {
            chain.unshift(li);
        }

        /* mục hiển thị sâu nhất: đi xuống chừng nào mục cha còn đang mở */
        let shown = chain[0] || null;
        for (let i = 0; i < chain.length - 1 && chain[i].classList.contains(EXPANDED); i++) {
            shown = chain[i + 1];
        }

        document.querySelectorAll(NAV + ' .' + ACTIVE + ', ' + NAV + ' .' + CURRENT)
            .forEach(el => el.classList.remove(ACTIVE, CURRENT));
        chain.forEach(li => li.classList.add(ACTIVE));
        if (shown) shown.classList.add(CURRENT);

        if (shown !== lastShown) {
            lastShown = shown;
            if (shown) keepVisible(shown.querySelector(':scope > a.vector-toc-link'));
        }
    }

    /* Cuộn riêng cột mục lục để mục đang đọc luôn nằm trong tầm nhìn */
    function keepVisible(link) {
        const box = link && link.closest('.sidebar');
        if (!box || box.scrollHeight <= box.clientHeight) return;
        const b = box.getBoundingClientRect();
        const r = link.getBoundingClientRect();
        if (r.top < b.top) box.scrollTop -= b.top - r.top + 8;
        else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom + 8;
    }

    function schedule() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }

    function init() {
        setupTocTabs()
        build();
        update();
    }

    /* Bấm nút: ẩn/hiện các mục con */
    document.addEventListener('click', e => {
        const btn = e.target.closest(NAV + ' .vector-toc-toggle');
        if (!btn) return;
        const li = btn.parentElement;
        const open = !li.classList.contains(EXPANDED);
        li.classList.toggle(EXPANDED, open);
        update();
    });

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();

    function start() {
        init();
        /* TOC được thay nội dung (vd. đổi Đại số/Hình học) thì dựng lại */
        const nav = document.querySelector(NAV);
        if (!nav) return;
        let timer;
        new MutationObserver(() => {
            clearTimeout(timer);
            timer = setTimeout(init, 50);
        }).observe(nav, { childList: true, subtree: true });
    }

    function setupTocTabs() {
        const tabs = [
            { button: document.getElementById('daiso'),   list: document.getElementById('ldaiso'), content: document.querySelector('.body #content-so')},
            { button: document.getElementById('hinhhoc'), list: document.getElementById('lhinhhoc'), content: document.querySelector('.body #content-hi')}
        ];
        const params = new URLSearchParams(location.search);
        const type = params.get("type");
        function show(index) {
            tabs.forEach((tab, i) => {
                const on = i === index;
                tab.button.className = 'selectbutton selectbutton-onActive-' + on;
                tab.list.className = 'container-show-' + on;
                tab.content.className = 'container-show-' + on;

                // if (window.MathJax && window.MathJax.typesetPromise) {
                //     MathJax.typesetPromise([tab.content]).catch((err) => console.log('Lỗi MathJax:', err));
                // }
            });
        }
    
        tabs.forEach((tab, i) => tab.button.addEventListener('click', () => show(i)));
        show(0); // mặc định: hiện Đại số, ẩn Hình học
        if(type==="so"){
            show(0);
        } else if (type==="hi"){
            show(1);
        }
    }
}})();
