// Shows the service menu from data/services.json, which the admin edits.
// services.html gets the full price list; index.html gets the category links.
{
    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    };
    // New categories have no id yet, so make one from the name.
    const idOf = c => c.id || c.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

    const link = (category, page = '') => {
        const a = el('a', '', category.name);
        a.href = `${page}#${idOf(category)}`;
        return a;
    };

    const section = category => {
        const items = category.items || [];
        const node = el('section', 'service');
        node.id = idOf(category);
        const header = el('header');
        header.append(el('h2', '', category.name));
        if (category.note) header.append(el('p', '', category.note));
        const list = el('ul', items.length > 12 ? 'long' : '');
        for (const item of items) {
            const line = el('div', 'service-line');
            line.append(el('span', 'service-name', item.name), el('span', 'service-price', item.price));
            const row = el('li');
            row.append(line);
            if (item.description) row.append(el('p', 'service-description', item.description));
            list.append(row);
        }
        node.append(header, list);
        return node;
    };

    const links = document.getElementById('serviceLinks');
    const list = document.getElementById('serviceList');

    fetch('data/services.json', { cache: 'no-cache' })
        .then(res => {
            if (!res.ok) throw new Error('services.json: ' + res.status);
            return res.json();
        })
        .then(({ categories }) => {
            if (links) {
                links.append(...categories.map(c => {
                    const row = el('li');
                    row.append(link(c, 'services.html'));
                    return row;
                }));
            }
            if (list) {
                document.getElementById('serviceJump').append(...categories.map(c => link(c)));
                list.append(...categories.map(section));
                // The sections did not exist when the browser first looked for the #link.
                const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
                if (target) target.scrollIntoView({ behavior: 'instant' });
            }
        })
        .catch(error => {
            console.error(error);
            if (list) list.append(el('p', 'service-error', 'Our price list could not load. Please refresh the page or call us at (630) 833-0209.'));
        });
}
