/* Shared popup system — see /shared/popup.css
 *
 * Usage:
 *   const popup = Popup.open({
 *       icon: '<svg ...>...</svg>',      // SVG string, or an image URL
 *       title: "Are you sure?",
 *       text: "This will do a thing.",
 *       items: [
 *           {
 *               icon: '<svg ...>...</svg>',  // SVG string, or an image URL
 *               title: "Confirm",
 *               color: "#4a46b7",
 *               onClick: (popup) => { ... },  // optional
 *               closeOnClick: true            // optional, defaults to true
 *           },
 *           ...
 *       ],
 *       onClose: () => { ... }            // optional
 *   });
 *
 *   popup.close();
 */
const Popup = (() => {
    function isSvgString(value) {
        return typeof value === "string" && value.trim().startsWith("<svg");
    }

    function buildIcon(icon, alt, className) {
        if (!icon) return null;

        const wrapper = document.createElement("span");
        wrapper.className = className;

        if (isSvgString(icon)) {
            wrapper.innerHTML = icon;
        } else {
            const img = document.createElement("img");
            img.src = icon;
            img.alt = alt || "";
            wrapper.appendChild(img);
        }

        return wrapper;
    }

    function open(options = {}) {
        const {
            icon,
            title,
            text,
            items = [],
            onClose
        } = options;

        const overlay = document.createElement("div");
        overlay.className = "popup-overlay";

        const popupEl = document.createElement("div");
        popupEl.className = "popup";
        popupEl.setAttribute("role", "dialog");
        popupEl.setAttribute("aria-modal", "true");
        if (title) popupEl.setAttribute("aria-label", title);

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "popup-close";
        closeBtn.setAttribute("aria-label", "Close");
        closeBtn.innerHTML =
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
            'stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"></line>' +
            '<line x1="18" y1="6" x2="6" y2="18"></line></svg>';
        popupEl.appendChild(closeBtn);

        if (icon || title) {
            const header = document.createElement("div");
            header.className = "popup-header";

            const iconEl = buildIcon(icon, title, "popup-icon");
            if (iconEl) header.appendChild(iconEl);

            if (title) {
                const titleEl = document.createElement("h2");
                titleEl.className = "popup-title";
                titleEl.textContent = title;
                header.appendChild(titleEl);
            }

            popupEl.appendChild(header);
        }

        if (text) {
            const textEl = document.createElement("p");
            textEl.className = "popup-text";
            textEl.textContent = text;
            popupEl.appendChild(textEl);
        }

        if (items.length) {
            const list = document.createElement("div");
            list.className = "popup-items";

            items.forEach(item => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "popup-item";
                if (item.color) btn.style.setProperty("--item-color", item.color);

                const itemIcon = buildIcon(item.icon, item.title, "popup-item-icon");
                if (itemIcon) btn.appendChild(itemIcon);

                const titleEl = document.createElement("span");
                titleEl.className = "popup-item-title";
                titleEl.textContent = item.title || "";
                btn.appendChild(titleEl);

                btn.addEventListener("click", () => {
                    if (typeof item.onClick === "function") item.onClick(handle);
                    if (item.closeOnClick !== false) handle.close();
                });

                list.appendChild(btn);
            });

            popupEl.appendChild(list);
        }

        overlay.appendChild(popupEl);
        document.body.appendChild(overlay);
        document.body.classList.add("popup-open");

        function onOverlayClick(e) {
            if (e.target === overlay) handle.close();
        }

        function onKeydown(e) {
            if (e.key === "Escape") handle.close();
        }

        function close() {
            overlay.removeEventListener("click", onOverlayClick);
            document.removeEventListener("keydown", onKeydown);
            overlay.classList.remove("open");

            overlay.addEventListener("transitionend", () => overlay.remove(), { once: true });
            // Fallback in case no transition runs (e.g. reduced motion)
            setTimeout(() => overlay.remove(), 250);

            document.body.classList.remove("popup-open");
            if (typeof onClose === "function") onClose();
        }

        closeBtn.addEventListener("click", () => handle.close());
        overlay.addEventListener("click", onOverlayClick);
        document.addEventListener("keydown", onKeydown);

        requestAnimationFrame(() => overlay.classList.add("open"));

        const handle = { close, overlay, popupEl };
        return handle;
    }

    return { open };
})();
