// Adds the WES footer strip under a captured photo
export async function addWatermark(src) {
    try {
        const mark = new Image();
        mark.src = 'images/photowatermark.jpg';
        await mark.decode();
        const w = src.width;
        const h = Math.round(w * mark.naturalHeight / mark.naturalWidth);
        const out = document.createElement('canvas');
        out.width = w;
        out.height = src.height + h;
        const c = out.getContext('2d');
        c.drawImage(src, 0, 0);
        c.drawImage(mark, 0, src.height, w, h);
        return out;
    } catch (e) {
        return src;   // never lose the photo
    }
}
