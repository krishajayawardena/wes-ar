// WES SNAP photo gallery, stored in this browser with IndexedDB
const open = () => new Promise((ok, no) => {
    const r = indexedDB.open('wes-snap', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('photos', { autoIncrement: true });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
});

async function run(mode, action) {
    const db = await open();
    return new Promise((ok, no) => {
        const tx = db.transaction('photos', mode);
        const req = action(tx.objectStore('photos'));
        tx.oncomplete = () => { db.close(); ok(req.result); };
        tx.onerror = () => no(tx.error);
    });
}

export async function savePhoto(blob) {
    await run('readwrite', s => s.add(blob));
    await showGallery();
}

export async function showGallery() {
    const box = document.getElementById('gallery');
    const keys = await run('readonly', s => s.getAllKeys());
    const blobs = await run('readonly', s => s.getAll());
    box.querySelectorAll('img').forEach(i => URL.revokeObjectURL(i.src));
    box.replaceChildren(...blobs.map((blob, i) => {
        const url = URL.createObjectURL(blob);
        const item = document.createElement('div');
        item.innerHTML = `<img alt="WES Snap photo" style="width:110px;display:block;border-radius:8px">
            <a download="wes-snap-${keys[i]}.jpg">Save</a> <button type="button">Delete</button>`;
        item.querySelector('img').src = url;
        item.querySelector('a').href = url;
        item.querySelector('button').onclick = async () => {
            await run('readwrite', s => s.delete(keys[i]));
            showGallery();
        };
        return item;
    }).reverse());
}
