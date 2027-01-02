// Builds the photo grids and the enlarged photo viewer on gallery.html.
// The photos are listed in data/gallery.json, which the admin edits.
let photos = [];

const viewer = document.getElementById('viewer');
const viewerImage = document.getElementById('viewerImage');
let shown = 0;

function show(index) {
    shown = (index + photos.length) % photos.length;
    viewerImage.src = photos[shown].src;
    viewerImage.alt = photos[shown].alt;
}

function addPhoto(photo, i) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Enlarge: ${photo.alt}`);
    const image = document.createElement('img');
    image.loading = 'lazy';
    image.src = photo.src;
    image.alt = '';
    button.append(image);
    button.addEventListener('click', () => {
        show(i);
        viewer.showModal();
    });
    document.getElementById(photo.grid).append(button);
}

fetch('data/gallery.json', { cache: 'no-cache' })
    .then(res => {
        if (!res.ok) throw new Error('gallery.json: ' + res.status);
        return res.json();
    })
    .then(({ nails, salon }) => {
        photos = [
            ...(nails || []).map((src, i) => ({ src, grid: 'nailGallery', alt: `Nail design ${i + 1}` })),
            ...(salon || []).map((src, i) => ({ src, grid: 'salonGallery', alt: `Inside the salon, photo ${i + 1}` })),
        ];
        photos.forEach(addPhoto);
    })
    .catch(console.error);

document.getElementById('viewerPrev').addEventListener('click', () => show(shown - 1));
document.getElementById('viewerNext').addEventListener('click', () => show(shown + 1));
document.getElementById('viewerClose').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(shown - 1);
    if (e.key === 'ArrowRight') show(shown + 1);
});
