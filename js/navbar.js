// Loads the shared menu (navbar.html) into every page's header.
fetch('navbar.html')
    .then(res => {
        if (!res.ok) throw new Error('navbar.html: ' + res.status);
        return res.text();
    })
    .then(html => {
        const header = document.getElementById('site-header');
        header.innerHTML = html;

        const page = location.pathname.split('/').pop() || 'index.html';
        const current = header.querySelector(`nav a[href="${page}"]`);
        if (current) current.setAttribute('aria-current', 'page');

        const toggle = header.querySelector('.menu-toggle');
        const setOpen = open => {
            header.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', open);
            toggle.textContent = open ? 'Close' : 'Menu';
        };
        toggle.addEventListener('click', () => setOpen(!header.classList.contains('open')));
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && header.classList.contains('open')) {
                setOpen(false);
                toggle.focus();
            }
        });
    })
    .catch(console.error);
