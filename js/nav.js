(function () {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');

    if (!toggle || !nav) {
        return;
    }

    var item = nav.querySelector('.nav-item');
    var dropToggle = nav.querySelector('.dropdown-toggle');
    var dropdown = nav.querySelector('.nav-dropdown');

    function setDropdown(open) {
        if (!dropToggle || !dropdown) {
            return;
        }
        dropdown.classList.toggle('is-open', open);
        dropToggle.setAttribute('aria-expanded', String(open));
    }

    function openMenu() {
        nav.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Close menu');
        document.body.classList.add('nav-open');
    }

    function closeMenu() {
        setDropdown(false);
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        document.body.classList.remove('nav-open');
    }

    function isOpen() {
        return nav.classList.contains('is-open');
    }

    toggle.addEventListener('click', function () {
        if (isOpen()) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    if (item && dropToggle && dropdown) {
        dropToggle.addEventListener('click', function () {
            setDropdown(!dropdown.classList.contains('is-open'));
        });

        document.addEventListener('click', function (event) {
            if (!item.contains(event.target)) {
                setDropdown(false);
            }
        });

        item.addEventListener('focusout', function (event) {
            if (event.relatedTarget && !item.contains(event.relatedTarget)) {
                setDropdown(false);
            }
        });
    }

    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') {
            return;
        }
        if (dropdown && dropdown.classList.contains('is-open')) {
            setDropdown(false);
            dropToggle.focus();
        } else if (isOpen()) {
            closeMenu();
            toggle.focus();
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 800 && isOpen()) {
            closeMenu();
        }
    });
})();
