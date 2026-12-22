import { loadAndRender } from './render.js';
window.MathJax = {
    tex: {
        inlineMath: [['$', '$'], ['\\(', '\\)']],
        displayMath: [['$$', '$$'], ['\\[', '\\]']]
    },
    chtml: {
        matchFontHeight: false,
        scale: 1.25
    },
    svg: {
        matchFontHeight: false,
        scale: 1.25
  }
};

const SCRIPTS = [
    '../scripts/toc.js',
    '../scripts/search.js'
]
const STYLES = []

const mathJaxReady = new Promise((resolve, reject) => {
    const mathJaxScript = document.createElement('script');
    mathJaxScript.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';
    mathJaxScript.id = 'MathJax-script';
    mathJaxScript.async = true;
    mathJaxScript.onload = () => resolve(window.MathJax);
    mathJaxScript.onerror = reject;
    document.head.appendChild(mathJaxScript);
});

export function standard_render(){
    // ô tìm kiếm
    const htmlblock = document.querySelector('header');
    const FOOTER = document.querySelector('.site-footer');
    const HEAD = document.querySelector('head');


    htmlblock.innerHTML = 
`
<a class="site-logo" href="./index.html">
    <span class="logo-mark" aria-hidden="true"><img src='../assets/icon.svg'></img></span>
    <span class="logo-text">
        <strong>TOÁN HỌC TOÀN DIỆN</strong>
        <small>Bách khoa Toán học phổ thông</small>
    </span>
</a>
<nav class="topbox">
<a href='./index.html'>
<button>Trang chủ</button>
</a>
<a href='./l10.html'>
<button>Lớp 10</button>
</a>
<a href='./l11.html'>
<button>Lớp 11</button>
</a>
<a href='./l12.html'>
<button>Lớp 12</button>
</a>
</nav>
<form class="site-search">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5"></circle>
        <line x1="15.5" y1="15.5" x2="21" y2="21"></line>
    </svg>
    <input type="search" name="q" placeholder="Tìm kiếm" autocomplete="off">
</form>
<ul class="site-search__list" id="search-suggestions" role="listbox" hidden></ul>
`;


    const header =
`
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=Be+Vietnam+Pro:wght@400;500;600&display=swap">
<link rel="icon" href="../favicon.ico">
`;


    FOOTER.innerHTML = 
`
<h4>Nhóm Toán học toàn diện</h4>
<p>Toán học toàn diện - bách khoa toán học THPT</p>
`;

    HEAD.insertAdjacentHTML("beforeend",header);
}


export function render_single_opt_pages(html_name, data_path = []) {
    return new Promise((resolve) => {
        const insertbody = async () => {
            standard_render();
    const sidebar = 
`
<h2>Mục lục</h2>
<div class="sidebox sticky">
    <div class='header-linkbox-buttons'>
        <button class='selectbutton selectbutton-onActive-true' id='daiso' style='display:none'>Đại số</button>
        <button class='selectbutton selectbutton-onActive-false' id='hinhhoc' style='display:none'>Hình học</button>
    </div>
    <nav class='linkcontainer'>
        <ul class='container-show-true' id='ldaiso'></ul>
        <ul class='container-show-false' id='lhinhhoc'></ul>
    </nav>
</div>
`;
    const content =
`
<h1 class="maintitle">${html_name}</h1>
<p class="tagline">Từ Toán Học Toàn Diện, nơi tổng hợp chương trình Toán phổ thông</p>
<div class="page_container">
    <div class="vector-content">
        <div class="body">
            <div id="content-so" class="container-show-true"></div>
            <div id="content-hi" class="container-show-false"></div>
        </div>
    </div>
</div>
`;

    const SIDEBAR = document.querySelector('.sidebar');
    const CONTENT = document.querySelector('.m-content');

    SIDEBAR.innerHTML = sidebar;
    CONTENT.innerHTML = content;
            await Promise.all([
                loadAndRender(data_path[0], ".body #content-so", "#ldaiso"),
            ]);
            resolve();
        };

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", insertbody);
        } else {
            insertbody();
        }
    });
}

export function render_content_pages(html_name, data_path = []) {
    return new Promise((resolve) => {
        const insertbody = async () => {
            standard_render();
    const sidebar = 
`
<h2>Mục lục</h2>
<div class="sidebox sticky">
    <div class='header-linkbox-buttons'>
        <button class='selectbutton selectbutton-onActive-true' id='daiso'>Đại số</button>
        <button class='selectbutton selectbutton-onActive-false' id='hinhhoc'>Hình học</button>
    </div>
    <nav class='linkcontainer'>
        <ul class='container-show-true' id='ldaiso'></ul>
        <ul class='container-show-false' id='lhinhhoc'></ul>
    </nav>
</div>
`;
    const content =
`
<h1 class="maintitle">${html_name}</h1>
<p class="tagline">Từ Toán Học Toàn Diện, nơi tổng hợp chương trình Toán phổ thông</p>
<div class="page_container">
    <div class="vector-content">
        <div class="body">
            <div id="content-so" class="container-show-true"></div>
            <div id="content-hi" class="container-show-false"></div>
        </div>
    </div>
</div>
`;

    const SIDEBAR = document.querySelector('.sidebar');
    const CONTENT = document.querySelector('.m-content');

    SIDEBAR.innerHTML = sidebar;
    CONTENT.innerHTML = content;
            await Promise.all([
                loadAndRender(data_path[0], ".body #content-so", "#ldaiso"),
                loadAndRender(data_path[1], ".body #content-hi", "#lhinhhoc")
            ]);
            resolve();
        };

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", insertbody);
        } else {
            insertbody();
        }
    });
}


window.addEventListener('load', () => {
  const loader = document.getElementById('loading-screen');
  loader.style.opacity = '0';
  setTimeout(() => {
    loader.style.display = 'none';
  }, 300);
});


function loadStyle(href) {
const link = document.createElement("link");
link.rel = "stylesheet";
link.href = href;
document.head.appendChild(link);
}

// Trả về Promise: resolve khi script đã tải và chạy xong
function loadScript(src) {
return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error("Không tải được " + src));
    document.body.appendChild(s);
});
}


export async function init(contentReadyPromise) {
    STYLES.forEach(loadStyle);
    for (const src of SCRIPTS) {
        try {
            await loadScript(src);
        } catch (err) {
            console.error(err);
        }
    }

    if (contentReadyPromise) await contentReadyPromise;
    await mathJaxReady;

    if (window.MathJax?.startup?.promise) {
        await window.MathJax.startup.promise;
    }

    const containerEl = document.querySelector('.body');
    if (containerEl && window.MathJax?.typesetPromise) {
        window.MathJax.typesetClear?.([containerEl]);
        await window.MathJax.typesetPromise([containerEl]);
    }
}