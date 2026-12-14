const CACHE = 'sovereign-1nr952g';
const ASSETS = ["./","./assets/index-yrFez1kr.js","./assets/index-CaMKVqsP.css","./art/portraits/alex_corin.jpg","./art/portraits/amara_osei.jpg","./art/portraits/bastian_kral.jpg","./art/portraits/bogdan_kresh.jpg","./art/portraits/clara_wren.jpg","./art/portraits/danica_vorel.jpg","./art/portraits/dragan_morev.jpg","./art/portraits/elias_roan.jpg","./art/portraits/felix_arden.jpg","./art/portraits/grace_holloway.jpg","./art/portraits/henrik_ostrand.jpg","./art/portraits/ilse_varga.jpg","./art/portraits/ines_corvo.jpg","./art/portraits/ingrid_vesterlund.jpg","./art/portraits/jonas_pell.jpg","./art/portraits/julian_marr.jpg","./art/portraits/katya_morel.jpg","./art/portraits/king_aldric.jpg","./art/portraits/king_rashid.jpg","./art/portraits/lena_brandt.jpg","./art/portraits/lev_arasov.jpg","./art/portraits/marco_valente.jpg","./art/portraits/marek_dahl.jpg","./art/portraits/mira_solenne.jpg","./art/portraits/nadia_hart.jpg","./art/portraits/noor_aziz.jpg","./art/portraits/oleg_tarn.jpg","./art/portraits/osric_hale.jpg","./art/portraits/pavel_drost.jpg","./art/portraits/player_f.jpg","./art/portraits/prince_samir.jpg","./art/portraits/queen_sofia.jpg","./art/portraits/rafael_duarte.jpg","./art/portraits/rosa_calder.jpg","./art/portraits/silvio_mendez.jpg","./art/portraits/sven_ottar.jpg","./art/portraits/teodor_halvik.jpg","./art/portraits/timur_zhakov.jpg","./art/portraits/tomas_barro.jpg","./art/portraits/tomas_reyk.jpg","./art/portraits/viktor_aldane.jpg","./art/scenes/office.jpg","./art/scenes/parliament.jpg","./art/scenes/personal.jpg","./art/scenes/press.jpg","./art/scenes/summit.jpg","./art/scenes/war.jpg","./icon-192.png","./icon-512.png","./icon.svg","./manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
// Pages are network-first so a new deploy is picked up immediately; hashed assets never change, so they are cache-first.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./', copy));
          return res;
        })
        .catch(() => caches.match('./')),
    );
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
