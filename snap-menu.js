// WES SNAP landing page and category pages. Needs only masks-data.js and qrcode.min.js,
// so these pages work even if the camera libraries fail to download.
(() => {
  const params = new URLSearchParams(location.search);
  const setId = ['raksha', 'sanniya'].includes(params.get('set')) ? params.get('set') : null;
  if (setId && params.has('mask')) return;               // camera mode is handled by wes-snap.html itself

  const menu = document.getElementById('menu');
  const mainBox = document.querySelector('.main-container');
  menu.hidden = false; mainBox.hidden = true; mainBox.style.setProperty('display', 'none', 'important');

  function makeQR(url) {
    const c = document.createElement('canvas');
    try {
      const q = qrcode(0, 'M'); q.addData(new URL(url, location.href).href); q.make();
      const n = q.getModuleCount(), z = 4; c.width = c.height = (n + 8) * z;
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#000';
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect((k + 4) * z, (r + 4) * z, z, z);
    } catch (e) { const s = document.createElement('span'); s.textContent = 'QR unavailable'; return s; }
    return c;
  }
  const exists = async u => { try { return (await fetch(u, { method: 'HEAD' })).ok; } catch (e) { return false; } };

  if (!setId) {                                           // landing page: two categories
    const tiles = document.createElement('div'); tiles.className = 'tiles';
    [['raksha', 'Raksha Mask Snap', 'RakshaDisplay'], ['sanniya', 'Sanni Mask Snap', 'SanniDisplay']].forEach(([id, label, img]) => {
      const t = document.createElement('div'); t.className = 'tl';
      t.innerHTML = `<a href="wes-snap.html?set=${id}" style="text-decoration:none"><img class="cover" alt="" src="images/${img}.jpg"><span class="lb">${label}</span></a>`;
      t.appendChild(makeQR(`wes-snap.html?set=${id}`));   // opens this category on the visitor's own device
      tiles.appendChild(t);
    });
    menu.appendChild(tiles); return;
  }

  // category page: one card per mask (only masks whose model is uploaded) + an "All masks" card
  document.querySelector('.hero p')?.setAttribute('hidden', '');
  menu.insertAdjacentHTML('beforeend', `<div class="catname">${setId === 'raksha' ? 'Raksha Mask Snap' : 'Sanni Mask Snap'}</div>`);
  const grid = document.createElement('div'); grid.className = 'snapgrid'; menu.appendChild(grid);
  const all = (window.WES_MASKS || []).filter(m => m.set === setId);
  const fit = () => {
    const w = innerWidth;
    if (w < 700) { grid.style.height = ''; grid.style.gridTemplateColumns = ''; return; }          // phones: normal vertical scrolling
    const cols = setId === 'raksha' ? 6 : (w >= 1100 ? 10 : 7);
    grid.style.gridTemplateColumns = `repeat(${cols},1fr)`;
    const foot = document.querySelector('footer')?.offsetHeight || 0;
    grid.style.height = Math.max(260, innerHeight - grid.getBoundingClientRect().top - foot - 70) + 'px'; // tablets and laptops: no scrolling
  };
  Promise.all(all.map(async m => (await exists(m.snap)) ? m : null)).then(list => {
    const ok = list.filter(Boolean);
    const cards = ok.map(m => ({ img: m.img, name: m.name, link: `mask.html?set=${setId}&mask=${m.id}`, snap: `wes-snap.html?set=${setId}&mask=${m.id}` }));
    if (ok.length) cards.push({ img: setId === 'raksha' ? 'images/AllYakaMask.jpg' : 'images/AllSanniMask.jpg', name: 'All Masks', link: `wes-snap.html?set=${setId}&mask=all`, snap: `wes-snap.html?set=${setId}&mask=all` });
    cards.forEach(cd => {
      const c = document.createElement('div'); c.className = 'sc';
      c.innerHTML = `<a class="im" href="${cd.link}"><img alt="${cd.name}" src="${cd.img}" onerror="this.outerHTML='<span style=&quot;font-size:40px&quot;>🎭</span>'"></a><div class="nm">${cd.name}</div><div class="q"></div>`;
      c.querySelector('.q').appendChild(makeQR(cd.snap));  // the camera opens on the visitor's own device
      grid.appendChild(c);
    });
    fit(); setTimeout(fit, 300);
  });
  addEventListener('resize', fit);
})();
