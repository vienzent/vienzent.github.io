(function () {
    const menuButton = document.querySelector('.site-menu-toggle');
    const mobileMenu = document.getElementById('site-mobile-navigation');
    const desktopBreakpoint = window.matchMedia('(min-width: 900px)');

    if (!menuButton || !mobileMenu) {
        return;
    }

    function closeMenu(options) {
        const returnFocus = options && options.returnFocus;

        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation menu');
        mobileMenu.hidden = true;
        document.body.classList.remove('site-menu-open');

        if (returnFocus) {
            menuButton.focus();
        }
    }

    function openMenu() {
        menuButton.setAttribute('aria-expanded', 'true');
        menuButton.setAttribute('aria-label', 'Close navigation menu');
        mobileMenu.hidden = false;
        document.body.classList.add('site-menu-open');
    }

    menuButton.addEventListener('click', function () {
        if (menuButton.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            return;
        }

        openMenu();
    });

    mobileMenu.addEventListener('click', function (event) {
        if (event.target.closest('a')) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
            closeMenu({ returnFocus: true });
        }
    });

    document.addEventListener('click', function (event) {
        if (
            menuButton.getAttribute('aria-expanded') === 'true' &&
            !mobileMenu.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            closeMenu();
        }
    });

    desktopBreakpoint.addEventListener('change', function (event) {
        if (event.matches) {
            closeMenu();
        }
    });
})();

(function () {
    const links = Array.from(document.querySelectorAll('[data-lightbox]'));
    if (!links.length || !HTMLDialogElement.prototype.showModal) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'media-lightbox';
    dialog.setAttribute('aria-labelledby', 'media-lightbox-title');
    dialog.innerHTML = '<div class="media-lightbox__panel"><div class="media-lightbox__toolbar"><p class="media-lightbox__position" aria-live="polite"></p><button class="media-lightbox__close" type="button" aria-label="Close enlarged media">Close</button></div><div class="media-lightbox__content"><img class="media-lightbox__image" alt=""><h2 class="media-lightbox__title" id="media-lightbox-title"></h2><p class="media-lightbox__caption"></p><p class="media-lightbox__disclosure" hidden></p><a class="media-lightbox__original-link" target="_blank" rel="noopener noreferrer">Open original image</a></div><nav class="media-lightbox__navigation" aria-label="Media navigation"><button type="button" class="media-lightbox__previous" aria-label="Previous media">Previous</button><button type="button" class="media-lightbox__next" aria-label="Next media">Next</button></nav></div>';
    document.body.appendChild(dialog);

    const image = dialog.querySelector('.media-lightbox__image');
    const title = dialog.querySelector('.media-lightbox__title');
    const caption = dialog.querySelector('.media-lightbox__caption');
    const disclosure = dialog.querySelector('.media-lightbox__disclosure');
    const original = dialog.querySelector('.media-lightbox__original-link');
    const position = dialog.querySelector('.media-lightbox__position');
    const previous = dialog.querySelector('.media-lightbox__previous');
    const next = dialog.querySelector('.media-lightbox__next');
    const close = dialog.querySelector('.media-lightbox__close');
    let active = 0;
    let opener = null;
    let scrollY = 0;
    let lockStyles = null;

    function lockPage() {
        if (lockStyles) return;
        scrollY = window.scrollY;
        const scrollbar = window.innerWidth - document.documentElement.clientWidth;
        lockStyles = {
            htmlOverflow: document.documentElement.style.overflow,
            bodyOverflow: document.body.style.overflow,
            bodyPosition: document.body.style.position,
            bodyTop: document.body.style.top,
            bodyWidth: document.body.style.width,
            bodyPaddingRight: document.body.style.paddingRight
        };
        document.documentElement.classList.add('media-lightbox-open');
        document.body.classList.add('media-lightbox-open');
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';
        document.body.style.paddingRight = `${scrollbar}px`;
    }

    function unlockPage() {
        if (!lockStyles) return null;
        document.documentElement.classList.remove('media-lightbox-open');
        document.body.classList.remove('media-lightbox-open');
        document.documentElement.style.overflow = lockStyles.htmlOverflow;
        document.body.style.overflow = lockStyles.bodyOverflow;
        document.body.style.position = lockStyles.bodyPosition;
        document.body.style.top = lockStyles.bodyTop;
        document.body.style.width = lockStyles.bodyWidth;
        document.body.style.paddingRight = lockStyles.bodyPaddingRight;
        const restoreY = scrollY;
        lockStyles = null;
        return restoreY;
    }

    function details(link) {
        const figure = link.closest('figure');
        const media = link.querySelector('img');
        const figureCaption = figure && figure.querySelector('figcaption > span:first-child');
        const figureDisclosure = figure && figure.querySelector('.site-case-disclosure');
        return {
            href: link.href,
            alt: media ? media.alt : '',
            title: link.dataset.lightboxTitle || (figureCaption ? figureCaption.textContent.trim() : media.alt),
            caption: link.dataset.lightboxCaption || (figureCaption ? figureCaption.textContent.trim() : ''),
            disclosure: link.dataset.lightboxDisclosure || (figureDisclosure ? figureDisclosure.textContent.trim() : '')
        };
    }

    function show(index) {
        active = (index + links.length) % links.length;
        const item = details(links[active]);
        image.src = item.href;
        image.alt = item.alt;
        title.textContent = item.title;
        caption.textContent = item.caption;
        disclosure.textContent = item.disclosure;
        disclosure.hidden = !item.disclosure;
        original.href = item.href;
        position.textContent = `${active + 1} of ${links.length}`;
        previous.hidden = links.length < 2;
        next.hidden = links.length < 2;
    }

    function open(index, link) {
        opener = link;
        show(index);
        if (!dialog.open) {
            lockPage();
            try { dialog.showModal(); } catch (error) { unlockPage(); throw error; }
        }
        close.focus();
    }

    links.forEach(function (link, index) {
        link.addEventListener('click', function (event) {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            open(index, link);
        });
    });

    close.addEventListener('click', function () { dialog.close(); });
    previous.addEventListener('click', function () { show(active - 1); });
    next.addEventListener('click', function () { show(active + 1); });
    dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') { event.preventDefault(); show(active - 1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); show(active + 1); }
        if (event.key === 'Home') { event.preventDefault(); show(0); }
        if (event.key === 'End') { event.preventDefault(); show(links.length - 1); }
    });
    dialog.addEventListener('close', function () {
        image.removeAttribute('src');
        const restoreY = unlockPage();
        if (opener) opener.focus({ preventScroll: true });
        opener = null;
        if (restoreY !== null) {
            setTimeout(function () { window.scrollTo(0, restoreY); }, 150);
        }
    });
})();
