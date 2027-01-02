// Shows the current promotion from data/promotions.json as a pop-up.
// The first one that is switched on and within its dates is used, and each
// visitor sees it once per visit. Add ?preview=promotion to a page's address
// to see the top promotion at any time, even while it is switched off.
fetch('data/promotions.json', { cache: 'no-cache' })
    .then(res => {
        if (!res.ok) throw new Error('promotions.json: ' + res.status);
        return res.json();
    })
    .then(({ promotions }) => {
        const all = (promotions || []).filter(p => p && p.title);
        const preview = new URLSearchParams(location.search).get('preview') === 'promotion';
        // Today's date at the salon, as YYYY-MM-DD
        const today = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit',
        }).format(new Date());
        const promo = preview ? all[0] : all.find(p =>
            p.active && (!p.start || p.start <= today) && (!p.end || today <= p.end));
        if (!promo) return;

        const key = 'promotion:' + JSON.stringify(promo);
        let seen = false;
        try { seen = sessionStorage.getItem(key); } catch {}
        if (seen && !preview) return;

        const dialog = document.createElement('dialog');
        dialog.className = 'promotion';
        dialog.setAttribute('aria-labelledby', 'promotionTitle');

        if (promo.image) {
            const image = document.createElement('img');
            image.src = promo.image;
            image.alt = '';
            image.onerror = () => image.remove();
            dialog.append(image);
        }
        const text = document.createElement('div');
        const title = document.createElement('h2');
        title.id = 'promotionTitle';
        title.textContent = promo.title;
        text.append(title);
        if (promo.message) {
            const message = document.createElement('p');
            message.textContent = promo.message;
            text.append(message);
        }
        if (promo.button && promo.link) {
            const button = document.createElement('a');
            button.className = 'button';
            button.href = promo.link;
            button.textContent = promo.button;
            text.append(button);
        }
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'promotion-close';
        close.textContent = 'Close';
        close.addEventListener('click', () => dialog.close());
        dialog.append(text, close);
        dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
        dialog.addEventListener('close', () => dialog.remove());
        document.body.append(dialog);

        setTimeout(() => {
            if (document.querySelector('dialog[open]')) return; // don't cover the photo viewer
            dialog.showModal();
            try { sessionStorage.setItem(key, '1'); } catch {}
        }, preview ? 0 : 1200);
    })
    .catch(console.error);
