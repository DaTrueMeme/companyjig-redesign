const statusEl = document.getElementById("status");
const contentEl = document.getElementById("content");

function setStatus(text, isError = false) {
    statusEl.textContent = text;
    statusEl.classList.toggle("error", isError);
}

function normalizeUrl(url) {
    if (url.hostname === "github.com") {
        const m = url.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
        if (m) {
            return new URL(`https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}`);
        }
    }
    return url;
}

function parseSourceUrl(raw) {
    let url;
    try {
        url = new URL(raw.trim());
    } catch {
        try {
            url = new URL("https://" + raw.trim());
        } catch {
            return null;
        }
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return normalizeUrl(url);
}

function resolveRelativeUrls(root, base) {
    const fix = (el, attr) => {
        const val = el.getAttribute(attr);
        if (!val || val.startsWith("#")) return;
        try {
            el.setAttribute(attr, new URL(val, base).href);
        } catch { }
    };
    root.querySelectorAll("img[src]").forEach(el => fix(el, "src"));
    root.querySelectorAll("a[href]").forEach(el => {
        fix(el, "href");
        if (!el.getAttribute("href").startsWith("#")) {
            el.target = "_blank";
            el.rel = "noopener noreferrer";
        }
    });
}

async function loadMarkdown(raw) {
    const url = parseSourceUrl(raw);
    if (!url) {
        setStatus("That doesn't look like a valid http(s) link.", true);
        return;
    }

    contentEl.innerHTML = "";
    setStatus("Loading...");

    let text;
    try {
        const response = await fetch(url.href);
        if (!response.ok) {
            throw new Error(`The server responded with ${response.status} ${response.statusText}`.trim());
        }
        text = await response.text();
    } catch (err) {
        const corsHint = err instanceof TypeError
            ? " This is often because the host doesn't allow cross-origin requests (CORS). Raw file hosts like raw.githubusercontent.com work."
            : "";
        setStatus(`Couldn't load the file. ${err.message}.${corsHint}`, true);
        return;
    }

    const html = DOMPurify.sanitize(marked.parse(text, { gfm: true }));

    contentEl.innerHTML = html;
    resolveRelativeUrls(contentEl, url.href);
    setStatus("");

    const firstHeading = contentEl.querySelector("h1");
    if (firstHeading) {
        document.title = `Company Jig - ${firstHeading.textContent}`;
    }

    const link = document.createElement("a");
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = url.href;
}

function init() {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q && q.trim()) {
        loadMarkdown(q);
    } else {
        setStatus("No file specified. Add ?q=<link to a .md file> to the page URL.", true);
    }
}

init();
