// Builds the photo grids and the enlarged photo viewer on gallery.html.
// To add photos, put the files in src/ and extend the lists below.
const range = (from, to, path) =>
    Array.from({ length: to - from + 1 }, (_, i) => path(from + i));

const nailPhotos = [
    ...range(1, 8, i => `src/new-${i}.jpg`),
    ...range(1, 16, i => `src/nails-${i}.jpeg`),
];
const salonPhotos = [
    ...range(17, 20, i => `src/web/nails-${i}.jpeg`),
    ...range(2, 10, i => `src/update-${i}.jpg`),
];

const photos = [
    ...nailPhotos.map((src, i) => ({ src, alt: `Nail design ${i + 1}` })),
    ...salonPhotos.map((src, i) => ({ src, alt: `Inside the salon, photo ${i + 1}` })),
];

const viewer = document.getElementById('viewer');
const viewerImage = document.getElementById('viewerImage');
let shown = 0;

function show(index) {
    shown = (index + photos.length) % photos.length;
    viewerImage.src = photos[shown].src;
    viewerImage.alt = photos[shown].alt;
}

photos.forEach((photo, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Enlarge: ${photo.alt}`);
    const image = document.createElement('img');
    image.loading = i < 8 ? 'eager' : 'lazy';
    image.src = photo.src;
    image.alt = '';
    button.append(image);
    button.addEventListener('click', () => {
        show(i);
        viewer.showModal();
    });
    document.getElementById(i < nailPhotos.length ? 'nailGallery' : 'salonGallery').append(button);
});

document.getElementById('viewerPrev').addEventListener('click', () => show(shown - 1));
document.getElementById('viewerNext').addEventListener('click', () => show(shown + 1));
document.getElementById('viewerClose').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(shown - 1);
    if (e.key === 'ArrowRight') show(shown + 1);
});
