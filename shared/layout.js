(function () {
    const headerHTML = `
    <div class="mininav">
        <button id="open-sidebar-button" onclick="openSidebar()">
            <svg fill="#fff" xmlns="http://www.w3.org/2000/svg" id="mdi-menu" viewBox="0 0 24 24"><path d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z" /></svg>
        </button>
    </div>

    <nav id="navbar">
        <ul>
            <li><button id="close-sidebar-button" onclick="closeSidebar()"><svg fill="#fff" xmlns="http://www.w3.org/2000/svg" id="mdi-close" viewBox="0 0 24 24"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" /></svg></button></li>
            <li class="home-li"><a href="/"><img src="/assets/fav.png" alt="Logo"></a></li>
            <li><a href="/lcwordle">
                <svg class="nav-icon" fill="#fff" xmlns="http://www.w3.org/2000/svg" id="mdi-gamepad-variant" viewBox="0 0 24 24"><path d="M7,6H17A6,6 0 0,1 23,12A6,6 0 0,1 17,18C15.22,18 13.63,17.23 12.53,16H11.47C10.37,17.23 8.78,18 7,18A6,6 0 0,1 1,12A6,6 0 0,1 7,6M6,9V11H4V13H6V15H8V13H10V11H8V9H6M15.5,12A1.5,1.5 0 0,0 14,13.5A1.5,1.5 0 0,0 15.5,15A1.5,1.5 0 0,0 17,13.5A1.5,1.5 0 0,0 15.5,12M18.5,9A1.5,1.5 0 0,0 17,10.5A1.5,1.5 0 0,0 18.5,12A1.5,1.5 0 0,0 20,10.5A1.5,1.5 0 0,0 18.5,9Z" /></svg>
                Wordle
            </a></li>
            <li><a href="/team">
                <svg class="nav-icon" fill="#fff" xmlns="http://www.w3.org/2000/svg" id="mdi-account-group" viewBox="0 0 24 24"><path d="M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" /></svg>
                The Team
            </a></li>
            <li><a href="/contact">
                <svg class="nav-icon" fill="#fff" xmlns="http://www.w3.org/2000/svg" id="mdi-email" viewBox="0 0 24 24"><path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" /></svg>
                Contact
            </a></li>
        </ul>
    </nav>

    <div id="overlay" onclick="closeSidebar()"></div>
    `;

    const footerHTML = `
    <footer>
        <img src="/assets/fav.png" alt="Logo">
        © 2026 Company Jig | Developed by DaTrueMeme | All drawn assets by Honee
    </footer>
    `;

    const headerSlot = document.getElementById('site-header');
    const footerSlot = document.getElementById('site-footer');

    if (headerSlot) headerSlot.outerHTML = headerHTML;
    if (footerSlot) footerSlot.outerHTML = footerHTML;

    window.openSidebar = function () {
        const navbar = document.getElementById('navbar');
        if (navbar) navbar.classList.add('show');
    };
    
    window.closeSidebar = function () {
        const navbar = document.getElementById('navbar');
        if (navbar) navbar.classList.remove('show');
    };

    function setActiveLink() {
        const navLinks = document.querySelectorAll('#navbar ul li a');
        const normalize = (path) => path.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
        const currentPath = normalize(location.pathname);

        navLinks.forEach(function (link) {
            const li = link.closest('li');
            if (!li || li.classList.contains('home-li')) return;

            let linkPath;
            try {
                linkPath = normalize(new URL(link.getAttribute('href'), location.origin).pathname);
            } catch (e) {
                return;
            }

            if (linkPath === currentPath) li.classList.add('active-link');
        });
    }

    setActiveLink();

    // ---- Site banner (config lives in /shared/banner.json) ----
    const BANNER_DISMISS_KEY = 'site-banner-dismissed';

    // Storage can throw (private mode, blocked cookies), so never let it break the page
    function getDismissedBannerText() {
        try { return localStorage.getItem(BANNER_DISMISS_KEY); } catch (e) { return null; }
    }

    function setDismissedBannerText(text) {
        try { localStorage.setItem(BANNER_DISMISS_KEY, text); } catch (e) { /* dismiss just won't persist */ }
    }

    function buildBannerIcon(icon) {
        if (!icon) return null;

        const wrap = document.createElement('span');
        wrap.className = 'site-banner-icon';
        wrap.setAttribute('aria-hidden', 'true');

        const type = icon.type || (icon.svg ? 'svg' : 'img');

        if (type === 'svg' && icon.svg) {
            // Parse as HTML so the <svg> doesn't need an xmlns, and only keep the <svg> element itself
            const svg = new DOMParser().parseFromString(icon.svg, 'text/html').querySelector('svg');
            if (!svg) return null;
            wrap.appendChild(document.importNode(svg, true));
        } else if (icon.src) {
            const img = document.createElement('img');
            img.src = icon.src;
            img.alt = '';
            wrap.appendChild(img);
        } else {
            return null;
        }

        return wrap;
    }

    function buildBanner(data) {
        const banner = document.createElement('div');
        banner.id = 'site-banner';

        if (data.backgroundColor) banner.style.backgroundColor = data.backgroundColor;
        if (data.textColor) banner.style.color = data.textColor;

        const icon = buildBannerIcon(data.icon);
        if (icon) banner.appendChild(icon);

        const text = document.createElement('span');
        text.className = 'site-banner-text';
        text.textContent = data.text;
        banner.appendChild(text);

        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'site-banner-close';
        close.setAttribute('aria-label', 'Dismiss banner');
        close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" /></svg>';
        close.addEventListener('click', function () {
            setDismissedBannerText(data.text);
            banner.remove();
        });
        banner.appendChild(close);

        return banner;
    }

    async function loadBanner() {
        try {
            const res = await fetch('/shared/banner.json', { cache: 'no-cache' });
            if (!res.ok) return;

            const data = await res.json();
            if (!data || data.enabled === false || !data.text) return;
            if (getDismissedBannerText() === data.text) return; // dismissed; a changed text shows it again

            document.body.prepend(buildBanner(data));
        } catch (e) {
            // Missing or malformed banner.json: just don't show a banner
        }
    }

    loadBanner();
})();

const elements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.2
});

elements.forEach(element => observer.observe(element));