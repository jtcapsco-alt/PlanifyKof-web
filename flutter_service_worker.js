// Esta dirección ya no se usa: el service worker viejo se elimina solo y manda al dominio oficial.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const claves = await caches.keys();
    await Promise.all(claves.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const ventanas = await self.clients.matchAll({ type: 'window' });
    ventanas.forEach((c) => c.navigate('https://planifykof.com/'));
  })());
});
