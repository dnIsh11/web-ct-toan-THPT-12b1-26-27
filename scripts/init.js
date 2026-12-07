import { loadAndRender } from '/scripts/render.js';
import { TOC } from '/scripts/toc.js';

window.MathJax = {
    tex: {
        inlineMath: [['$', '$'], ['\\(', '\\)']],
        displayMath: [['$$', '$$'], ['\\[', '\\]']]
    }
};

const mathJaxScript = document.createElement('script');
mathJaxScript.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';
mathJaxScript.id = 'MathJax-script';
mathJaxScript.async = true;
document.head.appendChild(mathJaxScript);

export function standard_render(){
    const htmldata = 
`
<a class="site-logo" href="/index.html">
    <span class="logo-mark" aria-hidden="true">π</span>
    <span class="logo-text">
        <strong>WEB TỔNG HỢP CT TOÁN THPT</strong>
        <small>Bách khoa toàn thư Toán học phổ thông</small>
    </span>
</a>
<nav id="topbox">
    <a href='/index.html'>
    <button>Trang chủ</button>
    </a>
    <a href='/pages/l10.html'>
        <button>Lớp 10</button>
    </a>
    <a href='/pages/l11.html'>
        <button>Lớp 11</button>
    </a>
    <a href='/pages/l12.html'>
        <button>Lớp 12</button>
    </a>
</nav>
`;
    const header =
`
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=Be+Vietnam+Pro:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/styles/main.css">
`;
    const footer = 
`
<h4>Nhóm trại giáo dưỡng</h4>
<p>Toán học toàn diện - bách khoa toán học THPT</p>
`;

    const htmlblock = document.querySelector('header');
    htmlblock.innerHTML = htmldata;
    
    const FOOTER = document.querySelector('.site-footer');
    const HEAD = document.querySelector('head');
    FOOTER.innerHTML = footer;
    HEAD.insertAdjacentHTML("beforeend",header);
}


export async function render_content_pages(html_name, data_path){
    const insertbody = () => {
    standard_render()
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
<p class="tagline">Từ Bách khoa Toán THPT, nơi tổng hợp chương trình Toán phổ thông</p>
<div class="page_container">
    <div class="vector-content">
        <div class="body">
        </div>
    </div>
</div>
`;

    const SIDEBAR = document.querySelector('.sidebar');
    const CONTENT = document.querySelector('.m-content');

    SIDEBAR.innerHTML = sidebar;
    CONTENT.innerHTML = content;

    loadAndRender(data_path, ".body", "#ldaiso");
    TOC();
    }


    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", insertbody);
    } else {
        insertbody();
    }

    
}

